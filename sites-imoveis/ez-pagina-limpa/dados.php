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

/** Bairros usados no cadastro, dos nomes mais longos para os mais curtos. */
function ezpl_conhecidos() {
	static $conhecidos = null;
	if ( null !== $conhecidos ) {
		return $conhecidos;
	}
	$c = ezpl_config();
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
	return $conhecidos;
}

/** Resumo de um imóvel. */
function ezpl_item( $p ) {
	$c     = ezpl_config();
	$zonas = ezpl_zonas();
	$termos = function ( $tax ) use ( $p ) {
		$t = get_the_terms( $p->ID, $tax );
		return is_array( $t ) ? $t : array();
	};
	$status = wp_list_pluck( $termos( $c['tax_etapa'] ), 'slug' );
	$vendido = array_intersect( array( 'vendido', 'vendida', 'alugado', 'alugada' ), $status ) || preg_match( '~\bvendid[oa]\b~iu', $p->post_title ) ;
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
		foreach ( ezpl_conhecidos() as $s => $nome ) {
			if ( false !== strpos( $ts, '-' . $s . '-' ) ) {
				$bairro = $nome;
				break;
			}
		}
	}
	// Slug pelo nome junta bairros cadastrados em dobro (Butantã / Butantã-2).
	$bslug  = sanitize_title( $bairro );
	$partes = preg_split( '~\s*[|:]\s*|\s+[–—-]\s+|,\s+~u', $titulo, 2 );
	return array(
		'id'     => $p->ID,
		'nome'   => $partes[0],
		'resto'  => isset( $partes[1] ) ? $partes[1] : '',
		'bairro' => $bairro,
		'bs'     => $bslug,
		'zona'   => $zona ? $zona : ezpl_zona_do_bairro( $bslug ),
		'etapa'  => ezpl_etapa( $status ),
		'd'      => ezpl_dorms( $titulo, get_post_meta( $p->ID, $c['m_dorms'], true ) ),
		'area'   => ezpl_area( $titulo, get_post_meta( $p->ID, $c['m_area'], true ) ),
		'vendido' => (bool) $vendido,
		'busca'  => str_replace( '-', ' ', sanitize_title( $titulo . ' ' . $bairro ) ),
	);
}

/** Resumo de todos os imóveis publicados, guardado por 1 hora. */
function ezpl_indice() {
	$idx = get_transient( 'ezpl_indice' );
	if ( is_array( $idx ) && isset( $idx['v'] ) && EZPL_VERSAO === $idx['v'] ) {
		return $idx['l'];
	}
	$c     = ezpl_config();
	$posts = get_posts( array(
		'post_type'        => $c['tipo'],
		'post_status'      => 'publish',
		'numberposts'      => -1,
		'orderby'          => 'date',
		'order'            => 'DESC',
		'suppress_filters' => true,
		'has_password'     => false,
	) );
	$lista = array();
	foreach ( $posts as $p ) {
		$i = ezpl_item( $p );
		if ( ! $i['vendido'] ) {
			$lista[] = $i;
		}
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

function ezpl_ola() {
	$c = ezpl_config();
	return 'ez' === $c['site'] ? 'Olá! Vim pelo site da EZ Brokers e quero ajuda para encontrar um imóvel.' : 'Olá! Vim pelo site e quero ajuda para encontrar um imóvel.';
}

/** Endereço de um post, mantendo a prévia do administrador. */
function ezpl_pl( $id ) {
	$u = get_permalink( $id );
	return ezpl_previa() ? add_query_arg( 'ez_previa', '1', $u ) : $u;
}

/** Bairros com quantidade, do maior para o menor. */
function ezpl_bairros() {
	$b = array();
	foreach ( ezpl_indice() as $i ) {
		if ( $i['bs'] ) {
			$b[ $i['bs'] ]['nome'] = $i['bairro'];
			$b[ $i['bs'] ]['n']    = isset( $b[ $i['bs'] ]['n'] ) ? $b[ $i['bs'] ]['n'] + 1 : 1;
		}
	}
	uasort( $b, function ( $x, $y ) {
		return $y['n'] - $x['n'];
	} );
	return $b;
}

/**
 * Região ou bairro: usa a página própria do site (que o Google conhece) quando
 * ela tem praticamente todos os imóveis; se não, usa a busca.
 */
function ezpl_link_local( $campo, $slug, $n ) {
	$c   = ezpl_config();
	$tax = 'regiao' === $campo ? $c['tax_zona'] : $c['tax_local'][0];
	if ( ezpl_imoveis_no_ar() || ezpl_previa() ) {
		$t = get_term_by( 'slug', $slug, $tax );
		if ( $t && $t->count >= 0.9 * $n ) {
			$u = get_term_link( $t );
			if ( ! is_wp_error( $u ) ) {
				return ezpl_previa() ? add_query_arg( 'ez_previa', '1', $u ) : $u;
			}
		}
	}
	return ezpl_link( array( $campo => $slug ) );
}

/** Tudo o que a página de um imóvel mostra, lido do cadastro de cada tema. */
function ezpl_imovel( $id ) {
	$ez = 'ez' === ezpl_config()['site'];
	$m  = function ( $k ) use ( $id ) {
		$v = get_post_meta( $id, $k, true );
		return is_scalar( $v ) ? trim( (string) $v ) : '';
	};
	$lista = function ( $k ) use ( $id ) {
		$v = get_post_meta( $id, $k, true );
		return is_array( $v ) ? array_values( $v ) : array();
	};
	$plantas = array();
	$fotos   = array();
	if ( $ez ) {
		$fotos    = get_post_meta( $id, 'REAL_HOMES_property_images', false );
		$endereco = $m( 'REAL_HOMES_property_address' );
		$banhos   = $m( 'REAL_HOMES_property_bathrooms' );
		$vagas    = $m( 'REAL_HOMES_property_garage' );
		$preco    = $m( 'REAL_HOMES_property_price' );
		$local    = explode( ',', $m( 'REAL_HOMES_property_location' ) );
		$video    = $m( 'REAL_HOMES_tour_video_url' );
		$grupo    = $lista( 'inspiry_video_group' );
		if ( ! $video && isset( $grupo[0]['inspiry_video_group_url'] ) ) {
			$video = (string) $grupo[0]['inspiry_video_group_url'];
		}
		foreach ( $lista( 'inspiry_floor_plans' ) as $p ) {
			$g = function ( $k ) use ( $p ) {
				return isset( $p[ 'inspiry_floor_plan_' . $k ] ) && is_scalar( $p[ 'inspiry_floor_plan_' . $k ] ) ? trim( (string) $p[ 'inspiry_floor_plan_' . $k ] ) : '';
			};
			$plantas[] = array( 'nome' => $g( 'name' ), 'texto' => $g( 'descr' ), 'img' => $g( 'image' ) );
		}
		$tax_car = 'property-feature';
		$agente  = 0;
		$ags     = get_post_meta( $id, 'REAL_HOMES_agents', false );
		array_walk_recursive( $ags, function ( $a ) use ( &$agente ) {
			$agente = $agente ? $agente : (int) $a;
		} );
	} else {
		$fotos = $lista( 'wpestate_property_gallery' );
		if ( ! $fotos ) {
			$fotos = array_filter( explode( ',', $m( 'image_to_attach' ) ) );
		}
		$titulos = $lista( 'plan_title' );
		$textos  = $lista( 'plan_description' );
		$imgs    = $lista( 'plan_image' );
		$anexos  = $lista( 'plan_image_attach' );
		foreach ( $titulos as $n => $t ) {
			$plantas[] = array(
				'nome'  => (string) $t,
				'texto' => isset( $textos[ $n ] ) ? (string) $textos[ $n ] : '',
				'img'   => ! empty( $anexos[ $n ] ) && wp_get_attachment_url( (int) $anexos[ $n ] ) ? wp_get_attachment_url( (int) $anexos[ $n ] ) : ( isset( $imgs[ $n ] ) ? (string) $imgs[ $n ] : '' ),
			);
		}
		if ( ! $fotos ) {
			// Cadastros antigos: as fotos são os anexos do imóvel.
			$fora = array_map( 'intval', $anexos );
			foreach ( get_attached_media( 'image', $id ) as $a ) {
				if ( ! in_array( $a->ID, $fora, true ) && ! preg_match( '~planta|implantacao~i', $a->post_name ) ) {
					$fotos[] = $a->ID;
				}
			}
		}
		$endereco = $m( 'property_address' );
		$banhos   = $m( 'property_bathrooms' );
		$vagas    = $m( 'property-garage' );
		$valor    = (float) $m( 'property_price' );
		$preco    = trim( $m( 'property_label_before' ) . ' ' . ( $valor > 0 ? 'R$ ' . number_format( $valor, 0, ',', '.' ) : '' ) . ' ' . $m( 'property_label' ) );
		$local    = array( $m( 'property_latitude' ), $m( 'property_longitude' ) );
		$video    = '';
		if ( $m( 'embed_video_id' ) ) {
			$video = ( 'vimeo' === $m( 'embed_video_type' ) ? 'https://vimeo.com/' : 'https://www.youtube.com/watch?v=' ) . rawurlencode( $m( 'embed_video_id' ) );
		}
		$tax_car = 'property_features';
		$agente  = (int) $m( 'property_agent' );
	}
	if ( $ez && is_numeric( $preco ) ) {
		$preco = (float) $preco > 0 ? 'R$ ' . number_format( (float) $preco, 0, ',', '.' ) : '';
	}
	$fotos = array_map( 'intval', array_filter( $fotos, 'is_scalar' ) );
	array_unshift( $fotos, (int) get_post_thumbnail_id( $id ) );
	$fotos = array_values( array_filter( array_unique( $fotos ), function ( $f ) {
		return $f && wp_attachment_is_image( $f );
	} ) );
	$car = get_the_terms( $id, $tax_car );
	return array(
		'fotos'    => array_slice( $fotos, 0, 30 ),
		'plantas'  => array_filter( $plantas, function ( $p ) {
			return $p['nome'] || $p['img'];
		} ),
		'endereco' => $endereco,
		'banhos'   => preg_match( '~^[1-9]~', $banhos ) ? $banhos : '',
		'vagas'    => preg_match( '~^[1-9]~', $vagas ) ? $vagas : '',
		'preco'    => $preco ? $preco : 'Consulte um corretor',
		'mapa'     => isset( $local[1] ) && is_numeric( trim( $local[0] ) ) && is_numeric( trim( $local[1] ) ) && (float) $local[0] ? trim( $local[0] ) . ',' . trim( $local[1] ) : '',
		'video'    => $video,
		'extras'   => is_array( $car ) ? wp_list_pluck( $car, 'name' ) : array(),
		'agente'   => $agente && 'publish' === get_post_status( $agente ) ? get_the_title( $agente ) : '',
	);
}

/** Troca os números antigos pelo WhatsApp escolhido, só na tela (o texto salvo não muda). */
function ezpl_trocar_fone( $html ) {
	if ( '1' !== get_option( 'ezpl_trocar', '1' ) ) {
		return $html;
	}
	$n = ezpl_config()['whats'];
	return preg_replace(
		array( '~(phone=|wa\.me/|tel:\+?)55119(?:40873190|42766861)~', '~\(?11\)?[\s-]*9(?:4087[\s-]?3190|4276[\s-]?6861)~' ),
		array( '${1}55' . $n, ezpl_fone( $n ) ),
		$html
	);
}

/** Texto do imóvel. */
function ezpl_texto( $post ) {
	$h = apply_filters( 'the_content', $post->post_content );
	$h = str_replace( ']]>', ']]&gt;', $h );
	$h = preg_replace( '~<(/?)h1\b~i', '<$1h2', $h );
	$h = preg_replace( '~<table\b~i', '<div class="rola"><table', $h );
	$h = preg_replace( '~</table>~i', '</table></div>', $h );
	return ezpl_trocar_fone( $h );
}
