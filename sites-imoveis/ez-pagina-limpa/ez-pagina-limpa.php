<?php
/**
 * Plugin Name: EZ Página Limpa
 * Description: Página inicial, busca, listas e páginas de imóvel mais simples, para eliezioimoveis.com.br (WPResidence) e ezbrokers.com.br (RealHomes). Só aparece para os visitantes depois de ativada em Configurações > Página Limpa. Não altera páginas, imóveis nem o tema.
 * Version: 1.1.0
 * Author: Eliezio Souza
 * Requires at least: 6.0
 * Requires PHP: 7.4
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'EZPL_VERSAO', '1.1.0' );
define( 'EZPL_DIR', plugin_dir_path( __FILE__ ) );
define( 'EZPL_URL', plugin_dir_url( __FILE__ ) );
define( 'EZPL_POR_PAGINA', 18 );

require_once EZPL_DIR . 'dados.php';
require_once EZPL_DIR . 'partes.php';
require_once EZPL_DIR . 'contatos.php';
require_once EZPL_DIR . 'admin.php';

/** A página nova está no ar para os visitantes? */
function ezpl_no_ar() {
	return '1' === get_option( 'ezpl_no_ar', '0' );
}

/** Prévia: só funciona para administrador conectado. */
function ezpl_previa() {
	return isset( $_GET['ez_previa'] ) && current_user_can( 'manage_options' );
}

/** Páginas de imóvel e listas: ligadas à parte da página inicial. */
function ezpl_imoveis_no_ar() {
	return '1' === get_option( 'ezpl_imoveis', '0' );
}

/** Qual tela nova cabe neste endereço: pagina, imovel, lista ou nada (vazio). */
function ezpl_qual() {
	if ( is_admin() || is_feed() || is_embed() || is_customize_preview() || null === ezpl_config() ) {
		return '';
	}
	// Não interfere quando a página está sendo editada.
	if ( isset( $_GET['elementor-preview'] ) || isset( $_GET['preview_id'] ) || isset( $_GET['preview'] ) ) {
		return '';
	}
	$c = ezpl_config();
	if ( is_front_page() ) {
		return ezpl_no_ar() || ezpl_previa() ? 'pagina' : '';
	}
	if ( ! ezpl_imoveis_no_ar() && ! ezpl_previa() ) {
		return '';
	}
	if ( is_singular( $c['tipo'] ) ) {
		$id = get_queried_object_id();
		// Páginas montadas à mão no Elementor ou com senha ficam como estão.
		if ( 'builder' === get_post_meta( $id, '_elementor_edit_mode', true ) || post_password_required( $id ) ) {
			return '';
		}
		return 'imovel';
	}
	if ( ! is_search() && ( is_post_type_archive( $c['tipo'] ) || is_tax( get_object_taxonomies( $c['tipo'] ) ) ) ) {
		return 'lista';
	}
	return '';
}

/** Filtros da busca, já validados. */
function ezpl_filtros() {
	$ler = function ( $k ) {
		return isset( $_GET[ $k ] ) && is_string( $_GET[ $k ] ) ? sanitize_text_field( wp_unslash( $_GET[ $k ] ) ) : '';
	};
	return array(
		'q'      => mb_substr( $ler( 'ez_q' ), 0, 80 ),
		'regiao' => sanitize_title( $ler( 'ez_regiao' ) ),
		'bairro' => sanitize_title( $ler( 'ez_bairro' ) ),
		'dorms'  => in_array( $ler( 'ez_dorms' ), array( '0', '1', '2', '3', '4' ), true ) ? $ler( 'ez_dorms' ) : '',
		'etapa'  => sanitize_key( $ler( 'ez_etapa' ) ),
		'pg'     => max( 1, (int) $ler( 'ez_pg' ) ),
	);
}

function ezpl_buscando() {
	return isset( $_GET['ez_busca'] );
}

/**
 * Troca só o arquivo que desenha a página. Se algo der errado na
 * montagem, a página antiga é mostrada normalmente.
 */
add_filter( 'template_include', function ( $template ) {
	$qual = ezpl_qual();
	if ( ! $qual ) {
		return $template;
	}
	if ( ezpl_previa() && ! defined( 'DONOTCACHEPAGE' ) ) {
		define( 'DONOTCACHEPAGE', true );
	}
	$nivel = ob_get_level();
	try {
		ob_start();
		require EZPL_DIR . $qual . '.php';
		$GLOBALS['ezpl_html'] = ob_get_clean();
		if ( strlen( $GLOBALS['ezpl_html'] ) < 2000 ) {
			return $template;
		}
		return EZPL_DIR . 'saida.php';
	} catch ( \Throwable $erro ) {
		while ( ob_get_level() > $nivel ) {
			ob_end_clean();
		}
		error_log( 'EZ Página Limpa: ' . $erro->getMessage() );
		return $template;
	}
}, PHP_INT_MAX );

/** Resultados de busca não vão para o Google; a página inicial continua indo. */
add_action( 'wp', function () {
	if ( ! ezpl_qual() || ! ( ezpl_buscando() || ezpl_previa() ) ) {
		return;
	}
	add_filter( 'wp_robots', function ( $r ) {
		unset( $r['index'] );
		$r['noindex'] = true;
		$r['follow']  = true;
		return $r;
	}, 9999 );
	add_filter( 'rank_math/frontend/robots', function ( $r ) {
		$r['index'] = 'noindex';
		return $r;
	}, 9999 );
	add_filter( 'wpseo_robots', function () {
		return 'noindex, follow';
	}, 9999 );
} );

/**
 * O tema e os construtores de página colocam dezenas de arquivos no topo e no
 * rodapé. Aqui passam só SEO, dados estruturados e medição (Google Ads, Tag
 * Manager, Analytics, pixel), que precisam continuar funcionando.
 */
function ezpl_so_essencial( $html ) {
	$medicao = '~googletagmanager|google-analytics|googlesyndication|googleadservices|gtag\s*\(|dataLayer|_googlesitekit|fbq\s*\(|connect\.facebook|clarity|hotjar|ttq\.|analytics\.tiktok|_linkedin~i';
	$sai     = array();
	preg_match_all( '~<title\b.*?</title>|<script\b.*?</script>|<noscript\b.*?</noscript>|<meta\b[^>]*>|<link\b[^>]*>~is', (string) $html, $m );
	foreach ( $m[0] as $tag ) {
		$inicio = strtolower( substr( $tag, 0, 7 ) );
		if ( '<script' === $inicio ) {
			if ( preg_match( '~^<script[^>]*ld\+json~i', $tag ) || preg_match( $medicao, $tag ) ) {
				$sai[] = $tag;
			}
		} elseif ( '<noscri' === $inicio ) {
			if ( preg_match( $medicao, $tag ) || false !== strpos( $tag, 'facebook.com/tr' ) ) {
				$sai[] = $tag;
			}
		} elseif ( 0 === strpos( $inicio, '<link' ) ) {
			if ( preg_match( '~rel=["\'](canonical|icon|shortcut icon|apple-touch-icon|alternate|next|prev)["\']~i', $tag ) ) {
				$sai[] = $tag;
			}
		} elseif ( 0 === strpos( $inicio, '<meta' ) ) {
			if ( ! preg_match( '~name=["\'](viewport|generator)["\']|charset=~i', $tag ) ) {
				$sai[] = $tag;
			}
		} else {
			$sai[] = $tag;
		}
	}
	return implode( "\n", $sai );
}

function ezpl_capturar( $funcao ) {
	ob_start();
	$funcao();
	return ezpl_so_essencial( ob_get_clean() );
}
