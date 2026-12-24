<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Diferenças entre os dois sites. Devolve null se o site não for nenhum deles. */
function ezpl_config() {
	static $c = false;
	if ( false !== $c ) {
		return $c;
	}
	$c = null;
	if ( post_type_exists( 'estate_property' ) ) {
		$c = array(
			'site'      => 'eliezio',
			'nome'      => 'Eliezio Souza',
			'tipo'      => 'estate_property',
			'tax_local' => array( 'property_area' ),
			'tax_zona'  => 'property_action_category',
			'tax_etapa' => 'property_status',
			'm_dorms'   => 'property_bedrooms',
			'm_area'    => 'property_size',
			'titulo'    => 'Apartamentos na planta e prontos em São Paulo',
			'sub'       => 'Escolha a região e o número de dormitórios. Se preferir, me chame no WhatsApp e eu procuro com você.',
			'logo'      => '/wp-content/uploads/2022/01/Eliezio-imoveis-logo-mobile.png',
			'logo_l'    => 500,
			'logo_a'    => 133,
			'insta'     => 'eliezio.corretordeimoveis',
			'creci'     => 'Eliezio Souza, corretor de imóveis. CRECI-SP 209.709-F',
			'menu'      => array( 'Corretores' => '/estate_agent', 'Blog' => '/category/blog', 'Contato' => '/contato' ),
			'rodape'    => array( 'Política de privacidade' => '/politica-de-privacidade', 'LGPD' => '/lgpd' ),
			'blog'      => '/category/blog',
			'wa'        => 'https://wa.me/55%s?text=%s',
			'fonte'     => 'montserrat',
			'email'     => '',
		);
	} elseif ( post_type_exists( 'property' ) && taxonomy_exists( 'property-city' ) ) {
		$c = array(
			'site'      => 'ez',
			'nome'      => 'EZ Brokers',
			'tipo'      => 'property',
			'tax_local' => array( 'property-city' ),
			'tax_zona'  => 'property-city',
			'tax_etapa' => 'property-status',
			'm_dorms'   => 'REAL_HOMES_property_bedrooms',
			'm_area'    => 'REAL_HOMES_property_size',
			'titulo'    => 'Encontre o seu lar em São Paulo',
			'sub'       => 'Lançamentos, imóveis prontos e locação, com corretores que acompanham você da busca à entrega das chaves.',
			'logo'      => '/wp-content/uploads/2025/11/logo-ezbrokers.png',
			'logo_l'    => 300,
			'logo_a'    => 300,
			'insta'     => 'ezbrokers',
			'creci'     => 'EZ Brokers. Av. Eng. Luiz Carlos Berrini, 1.748, conj. 1710. CRECI-SP 39.272-J',
			'menu'      => array( 'Blog' => '/blog-2/', 'Contato' => '#contato' ),
			'rodape'    => array(
				'Simulador da Caixa'      => 'https://www8.caixa.gov.br/siopiinternet-web/simulaOperacaoInternet.do?method=inicializarCasoUso',
				'Anuncie seu imóvel'      => 'https://www.ezbrokersimobiliaria.com/anuncie-seu-imovel',
				'Política de privacidade' => '/politica-de-privacidade/',
			),
			'blog'      => '/blog-2/',
			'wa'        => 'https://api.whatsapp.com/send?phone=55%s&text=%s',
			'fonte'     => 'dm-sans',
			'email'     => 'atendimento@ezbrokers.com.br',
		);
	}
	if ( $c ) {
		$c['whats'] = get_option( 'ezpl_whats', '11971118620' );
	}
	return $c;
}

function ezpl_fone( $n ) {
	return '(' . substr( $n, 0, 2 ) . ') ' . substr( $n, 2, -4 ) . '-' . substr( $n, -4 );
}

function ezpl_wa( $texto ) {
	$c = ezpl_config();
	return sprintf( $c['wa'], $c['whats'], rawurlencode( $texto ) );
}

function ezpl_zonas() {
	return array(
		'zona-sul'   => 'Zona Sul',
		'zona-oeste' => 'Zona Oeste',
		'zona-leste' => 'Zona Leste',
		'zona-norte' => 'Zona Norte',
		'centro'     => 'Centro',
	);
}

/** Bairro => zona, para imóveis cadastrados sem a zona. */
function ezpl_zona_do_bairro( $slug ) {
	static $m = null;
	if ( null === $m ) {
		$m     = array();
		$lista = array(
			'zona-sul'   => 'alto-da-boa-vista alto-do-ipiranga bosque-da-saude brooklin campo-belo campo-grande campo-limpo capao-redondo chacara-flora chacara-inglesa chacara-klabin chacara-santo-antonio ibirapuera indianopolis interlagos ipiranga jabaquara jardim-marajoara jardim-prudencia jardim-sao-luis jardim-sao-luiz jardim-umuarama jurubatuba klabin mirandopolis moema morumbi panamby paraiso praca-da-arvore sacoma santo-amaro sao-judas saude socorro vila-andrade vila-clementino vila-congonhas vila-cruzeiro vila-da-saude vila-das-belezas vila-das-merces vila-independencia vila-mariana vila-mascote vila-nova-conceicao vila-olimpia vila-prel jardim-botanico',
			'zona-oeste' => 'agua-branca alto-de-pinheiros barra-funda butanta itaim jaguare jardim-bonfiglioli jardim-das-perdizes jardim-guedala jardim-paulista lapa perdizes pinheiros pirituba pompeia rio-pequeno vila-dos-remedios vila-ipojuca vila-leopoldina vila-madalena vila-romana vila-sonia',
			'zona-leste' => 'alto-da-mooca belenzinho bras bresser engenheiro-goulart guaianases itaquera mooca parque-sao-lucas penha pq-do-carmo sao-mateus tatuape tiquatira vila-carrao vila-ema vila-guilhermina vila-matilde vila-prudente',
			'zona-norte' => 'casa-verde freguesia-do-o jacana limao parque-sao-domingos santana vila-guilherme vila-penteado',
			'centro'     => 'bela-vista bom-retiro campos-eliseos consolacao higienopolis liberdade pari republica santa-cecilia',
		);
		foreach ( $lista as $z => $bs ) {
			foreach ( explode( ' ', $bs ) as $b ) {
				$m[ $b ] = $z;
			}
		}
	}
	return isset( $m[ $slug ] ) ? $m[ $slug ] : '';
}

function ezpl_etapas() {
	return array(
		'lancamento' => 'Lançamento',
		'obras'      => 'Em obras',
		'pronto'     => 'Pronto para morar',
		'alugar'     => 'Para alugar',
	);
}

function ezpl_etapa( $slugs ) {
	$regras = array(
		'alugar'     => array( 'para-alugar' ),
		'pronto'     => array( 'pronto-para-morar' ),
		'obras'      => array( 'em-construcao' ),
		'lancamento' => array( 'lancamento', 'breve-lancamento', 'pre-lancamento', 'na-planta' ),
	);
	foreach ( $regras as $etapa => $s ) {
		if ( array_intersect( $s, $slugs ) ) {
			return $etapa;
		}
	}
	return '';
}

/** "Studios, 1 e 2 dormitórios" ou "1 a 3" => array(mínimo, máximo). */
function ezpl_dorms( $titulo, $campo ) {
	$n = array();
	$t = mb_strtolower( $titulo );
	if ( preg_match_all( '~\b(\d(?:\s*(?:,|e|a|ou|-|/)\s*\d)*)\s*(?:e\s+)?(?:dorm|dts|quarto|su[ií]te)~u', $t, $m ) ) {
		foreach ( $m[1] as $g ) {
			preg_match_all( '~\d~', $g, $d );
			$n = array_merge( $n, $d[0] );
		}
	}
	if ( preg_match_all( '~\b\d{1,2}\b~', (string) $campo, $d ) ) {
		$n = array_merge( $n, $d[0] );
	}
	if ( preg_match( '~\b(studio|st[uú]dio)s?\b~u', $t ) ) {
		$n[] = 0;
	}
	$n = array_filter( array_map( 'intval', $n ), function ( $x ) {
		return $x <= 6;
	} );
	return $n ? array( min( $n ), max( $n ) ) : null;
}

function ezpl_dorms_texto( $d ) {
	if ( ! $d ) {
		return '';
	}
	list( $a, $b ) = $d;
	if ( 0 === $b ) {
		return 'Studio';
	}
	$fim = 1 === $b ? ' dorm.' : ' dorms.';
	if ( 0 === $a ) {
		return 'Studio a ' . $b . $fim;
	}
	return ( $a === $b ? $a : $a . ' a ' . $b ) . $fim;
}

function ezpl_area( $titulo, $campo ) {
	if ( preg_match( '~(\d+(?:[.,]\d+)?)\s*(?:m²\s*)?(a|e|à|até)\s*(\d+(?:[.,]\d+)?)\s*m(?:²|2)~u', $titulo, $m ) ) {
		return $m[1] . ( 'e' === $m[2] ? ' e ' : ' a ' ) . $m[3] . ' m²';
	}
	$campo = trim( preg_replace( '~\s*(m²|m2)\s*$~u', '', (string) $campo ) );
	if ( preg_match( '~^\d+\.0+$~', $campo ) ) {
		$campo = (string) (int) $campo;
	}
	return preg_match( '~[1-9]~', $campo ) && mb_strlen( $campo ) < 20 ? $campo . ' m²' : '';
}

/** Resumo de todos os imóveis publicados, guardado por 1 hora. */
function ezpl_indice() {
	$idx = get_transient( 'ezpl_indice' );
	if ( is_array( $idx ) && isset( $idx['v'] ) && EZPL_VERSAO === $idx['v'] ) {
		return $idx['l'];
	}
	$c     = ezpl_config();
	$zonas = ezpl_zonas();
	$posts = get_posts( array(
		'post_type'        => $c['tipo'],
		'post_status'      => 'publish',
		'numberposts'      => -1,
		'orderby'          => 'date',
		'order'            => 'DESC',
		'suppress_filters' => true,
		'has_password'     => false,
	) );
	$conhecidos = array();
	foreach ( get_terms( array( 'taxonomy' => $c['tax_local'], 'hide_empty' => true ) ) as $t ) {
		$s = sanitize_title( $t->name );
		if ( ezpl_zona_do_bairro( $s ) ) {
			$conhecidos[ $s ] = $t->name;
		}
	}
	uksort( $conhecidos, function ( $a, $b ) {
		return strlen( $b ) - strlen( $a );
	} );
	$lista = array();
	foreach ( $posts as $p ) {
		$termos = function ( $tax ) use ( $p ) {
			$t = get_the_terms( $p->ID, $tax );
			return is_array( $t ) ? $t : array();
		};
		$status = wp_list_pluck( $termos( $c['tax_etapa'] ), 'slug' );
		if ( array_intersect( array( 'vendido', 'vendida', 'alugado', 'alugada' ), $status ) || preg_match( '~\bvendid[oa]\b~iu', $p->post_title ) ) {
			continue;
		}
		$zona = '';
		foreach ( $termos( $c['tax_zona'] ) as $t ) {
			if ( isset( $zonas[ $t->slug ] ) ) {
				$zona = $t->slug;
			}
		}
		$bairro = '';
		foreach ( $c['tax_local'] as $tax ) {
			foreach ( $termos( $tax ) as $t ) {
				$s = sanitize_title( $t->name );
				if ( ! isset( $zonas[ $s ] ) && 'sao-paulo' !== $s ) {
					$bairro = $t->name;
				}
			}
		}
		$titulo = html_entity_decode( wp_strip_all_tags( $p->post_title ), ENT_QUOTES, 'UTF-8' );
		if ( ! $bairro ) {
			// Sem bairro no cadastro: usa o que estiver escrito no título.
			$ts = '-' . sanitize_title( $titulo ) . '-';
			foreach ( $conhecidos as $s => $nome ) {
				if ( false !== strpos( $ts, '-' . $s . '-' ) ) {
					$bairro = $nome;
					break;
				}
			}
		}
		// Slug pelo nome junta bairros cadastrados em dobro (Butantã / Butantã-2).
		$bslug  = sanitize_title( $bairro );
		$partes = preg_split( '~\s*[|:]\s*|\s+[–—-]\s+|,\s+~u', $titulo, 2 );
		$lista[] = array(
			'id'     => $p->ID,
			'nome'   => $partes[0],
			'resto'  => isset( $partes[1] ) ? $partes[1] : '',
			'bairro' => $bairro,
			'bs'     => $bslug,
			'zona'   => $zona ? $zona : ezpl_zona_do_bairro( $bslug ),
			'etapa'  => ezpl_etapa( $status ),
			'd'      => ezpl_dorms( $titulo, get_post_meta( $p->ID, $c['m_dorms'], true ) ),
			'area'   => ezpl_area( $titulo, get_post_meta( $p->ID, $c['m_area'], true ) ),
			'busca'  => str_replace( '-', ' ', sanitize_title( $titulo . ' ' . $bairro ) ),
		);
	}
	set_transient( 'ezpl_indice', array( 'v' => EZPL_VERSAO, 'l' => $lista ), HOUR_IN_SECONDS );
	return $lista;
}

function ezpl_filtrar( $lista, $f ) {
	$palavras = '' === $f['q'] ? array() : array_filter( explode( '-', sanitize_title( $f['q'] ) ) );
	return array_values( array_filter( $lista, function ( $i ) use ( $f, $palavras ) {
		if ( $f['regiao'] && $i['zona'] !== $f['regiao'] ) {
			return false;
		}
		if ( $f['bairro'] && $i['bs'] !== $f['bairro'] ) {
			return false;
		}
		if ( $f['etapa'] && $i['etapa'] !== $f['etapa'] ) {
			return false;
		}
		if ( '' !== $f['dorms'] ) {
			$n = (int) $f['dorms'];
			if ( ! $i['d'] || $i['d'][1] < $n || ( $n < 4 && $i['d'][0] > $n ) ) {
				return false;
			}
		}
		foreach ( $palavras as $p ) {
			if ( false === strpos( $i['busca'], $p ) ) {
				return false;
			}
		}
		return true;
	} ) );
}

/** Quantos imóveis há por valor de um campo. */
function ezpl_contar( $lista, $campo ) {
	$n = array_count_values( array_filter( array_column( $lista, $campo ) ) );
	arsort( $n );
	return $n;
}

function ezpl_link( $filtros = array() ) {
	$a = array( 'ez_busca' => '1' );
	foreach ( $filtros as $k => $v ) {
		if ( '' !== $v && ! ( 'pg' === $k && $v < 2 ) ) {
			$a[ 'ez_' . $k ] = rawurlencode( (string) $v );
		}
	}
	return ezpl_inicio( $a );
}

function ezpl_inicio( $args = array() ) {
	if ( ezpl_previa() ) {
		$args['ez_previa'] = '1';
	}
	return add_query_arg( $args, home_url( '/' ) );
}

function ezpl_url( $caminho ) {
	return 0 === strpos( $caminho, 'http' ) || 0 === strpos( $caminho, '#' ) ? $caminho : home_url( $caminho );
}
