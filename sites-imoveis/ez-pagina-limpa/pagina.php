<?php
/** Página inicial e resultado de busca. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$c      = ezpl_config();
$ez     = 'ez' === $c['site'];
$todos  = ezpl_indice();
$f      = ezpl_filtros();
$busca  = ezpl_buscando();
$zonas  = ezpl_zonas();
$etapas = ezpl_etapas();
$oi     = $ez ? 'Olá! Vim pelo site da EZ Brokers e quero ajuda para encontrar um imóvel.' : 'Olá! Vim pelo site e quero ajuda para encontrar um imóvel.';

$bairros = array();
foreach ( $todos as $i ) {
	if ( $i['bs'] ) {
		$bairros[ $i['bs'] ]['nome'] = $i['bairro'];
		$bairros[ $i['bs'] ]['n']    = isset( $bairros[ $i['bs'] ]['n'] ) ? $bairros[ $i['bs'] ]['n'] + 1 : 1;
	}
}
$az = $bairros;
ksort( $az );
uasort( $bairros, function ( $a, $b ) {
	return $b['n'] - $a['n'];
} );

$cartao = function ( $i, $tag = 'h3' ) use ( $etapas ) {
	$img = get_the_post_thumbnail( $i['id'], array( 525, 328 ), array(
		'loading'      => 'lazy',
		'data-no-lazy' => '1',
		'class'        => 'skip-lazy',
		'alt'          => $i['nome'] . ( $i['bairro'] ? ', ' . $i['bairro'] : '' ),
		'sizes'        => '(max-width:640px) 92vw, (max-width:980px) 46vw, 380px',
	) );
	$dados = array_filter( array( ezpl_dorms_texto( $i['d'] ), $i['area'] ) );
	?>
	<li class="cartao">
		<a href="<?php echo esc_url( get_permalink( $i['id'] ) ); ?>">
			<span class="foto"><?php echo $img ? $img : '<span class="semfoto">Foto em breve</span>'; ?></span>
			<span class="txt">
				<<?php echo $tag; ?>><?php echo esc_html( $i['nome'] ); ?></<?php echo $tag; ?>>
				<?php if ( $i['bairro'] ) : ?><span class="onde"><?php echo esc_html( $i['bairro'] ); ?></span><?php endif; ?>
				<?php if ( $dados ) : ?><span class="dados"><?php echo esc_html( implode( ', ', $dados ) ); ?></span><?php endif; ?>
				<?php if ( $i['etapa'] ) : ?><span class="etapa"><?php echo esc_html( $etapas[ $i['etapa'] ] ); ?></span><?php endif; ?>
			</span>
		</a>
	</li>
	<?php
};

$formulario = function ( $f ) use ( $todos, $zonas, $etapas, $az ) {
	$nz = ezpl_contar( $todos, 'zona' );
	$ne = ezpl_contar( $todos, 'etapa' );
	$op = function ( $v, $t, $atual ) {
		echo '<option value="' . esc_attr( $v ) . '"' . selected( (string) $v, (string) $atual, false ) . '>' . esc_html( $t ) . '</option>';
	};
	?>
	<form class="busca" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" role="search">
		<input type="hidden" name="ez_busca" value="1">
		<?php if ( ezpl_previa() ) : ?><input type="hidden" name="ez_previa" value="1"><?php endif; ?>
		<p><label for="b-r">Região</label><select id="b-r" name="ez_regiao"><option value="">Todas</option>
		<?php foreach ( $zonas as $s => $n ) { if ( isset( $nz[ $s ] ) ) { $op( $s, $n, $f['regiao'] ); } } ?></select></p>
		<p><label for="b-b">Bairro</label><select id="b-b" name="ez_bairro"><option value="">Todos</option>
		<?php foreach ( $az as $s => $b ) { $op( $s, $b['nome'], $f['bairro'] ); } ?></select></p>
		<p><label for="b-d">Dormitórios</label><select id="b-d" name="ez_dorms"><option value="">Tanto faz</option>
		<?php foreach ( array( '0' => 'Studio', '1' => '1', '2' => '2', '3' => '3', '4' => '4 ou mais' ) as $s => $n ) { $op( $s, $n, $f['dorms'] ); } ?></select></p>
		<p><label for="b-e">Fase</label><select id="b-e" name="ez_etapa"><option value="">Todas</option>
		<?php foreach ( $etapas as $s => $n ) { if ( isset( $ne[ $s ] ) ) { $op( $s, $n, $f['etapa'] ); } } ?></select></p>
		<p class="nome"><label for="b-q">Nome do empreendimento</label><input id="b-q" type="search" name="ez_q" value="<?php echo esc_attr( $f['q'] ); ?>" placeholder="Opcional" autocomplete="off"></p>
		<button type="submit">Buscar imóveis</button>
	</form>
	<?php
};

$topo   = ezpl_capturar( 'wp_head' );
$corpo  = ezpl_capturar( 'wp_body_open' );
$rodape = ezpl_capturar( 'wp_footer' );
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php echo $topo; // phpcs:ignore ?>

<style id="ezpl-estilo">
@font-face{font-family:"EZ Texto";src:url("<?php echo esc_url( EZPL_URL . 'fontes/' . $c['fonte'] . '.woff2' ); ?>") format("woff2");font-weight:100 900;font-display:swap}
<?php echo file_get_contents( EZPL_DIR . 'estilo.css' ); // phpcs:ignore ?>

</style>
</head>
<body class="site-<?php echo esc_attr( $c['site'] ); ?>">
<?php echo $corpo; // phpcs:ignore ?>

<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<?php if ( ezpl_previa() ) : ?>
	<p class="previa">Prévia. <?php echo ezpl_no_ar() ? 'Esta página já está no ar.' : 'Os visitantes ainda veem a página antiga.'; ?> <a href="<?php echo esc_url( admin_url( 'options-general.php?page=ez-pagina-limpa' ) ); ?>">Voltar ao painel</a></p>
<?php endif; ?>

<header class="topo"><div class="larg">
	<a class="logo" href="<?php echo esc_url( ezpl_inicio() ); ?>"><img class="skip-lazy" data-no-lazy="1" src="<?php echo esc_url( home_url( $c['logo'] ) ); ?>" width="<?php echo (int) $c['logo_l']; ?>" height="<?php echo (int) $c['logo_a']; ?>" alt="<?php echo esc_attr( $c['nome'] ); ?>, página inicial"></a>
	<nav aria-label="Menu principal">
		<a href="<?php echo esc_url( ezpl_link() ); ?>">Imóveis</a>
		<?php foreach ( $c['menu'] as $n => $u ) : ?><a href="<?php echo esc_url( ezpl_url( $u ) ); ?>"><?php echo esc_html( $n ); ?></a><?php endforeach; ?>
	</nav>
	<a class="fone" href="<?php echo esc_url( ezpl_wa( $oi ) ); ?>"><span>WhatsApp </span><?php echo esc_html( ezpl_fone( $c['whats'] ) ); ?></a>
</div></header>

<main id="conteudo">
<?php if ( $busca ) :
	$achados = ezpl_filtrar( $todos, $f );
	$total   = count( $achados );
	$pags    = max( 1, (int) ceil( $total / EZPL_POR_PAGINA ) );
	$pg      = min( $f['pg'], $pags );
	$pagina  = array_slice( $achados, ( $pg - 1 ) * EZPL_POR_PAGINA, EZPL_POR_PAGINA );
	_prime_post_caches( array_column( $pagina, 'id' ), true, true );
	$onde = $f['bairro'] && isset( $bairros[ $f['bairro'] ] ) ? $bairros[ $f['bairro'] ]['nome'] : ( $f['regiao'] && isset( $zonas[ $f['regiao'] ] ) ? $zonas[ $f['regiao'] ] : '' );
	?>
	<div class="larg resultado">
		<h1><?php echo esc_html( $onde ? 'Imóveis: ' . $onde : 'Todos os imóveis' ); ?></h1>
		<?php $formulario( $f ); ?>
		<p class="conta" role="status"><?php
			if ( $total ) {
				echo esc_html( 1 === $total ? '1 imóvel encontrado' : number_format_i18n( $total ) . ' imóveis encontrados' );
			}
		?></p>
		<?php if ( $total ) : ?>
			<ul class="grade"><?php foreach ( $pagina as $i ) { $cartao( $i, 'h2' ); } ?></ul>
			<?php if ( $pags > 1 ) : ?>
			<nav class="paginas" aria-label="Páginas de resultado">
				<?php if ( $pg > 1 ) : ?><a href="<?php echo esc_url( ezpl_link( array_merge( $f, array( 'pg' => $pg - 1 ) ) ) ); ?>">Anterior</a><?php endif; ?>
				<span>Página <?php echo (int) $pg; ?> de <?php echo (int) $pags; ?></span>
				<?php if ( $pg < $pags ) : ?><a href="<?php echo esc_url( ezpl_link( array_merge( $f, array( 'pg' => $pg + 1 ) ) ) ); ?>">Próxima</a><?php endif; ?>
			</nav>
			<?php endif; ?>
		<?php else : ?>
			<div class="vazio">
				<h2>Nenhum imóvel com esses filtros</h2>
				<p>Tente tirar um dos filtros, ou diga no WhatsApp o que você procura. Nem tudo está no site.</p>
				<p><a class="botao" href="<?php echo esc_url( ezpl_wa( 'Olá! Procurei no site e não encontrei o imóvel que quero. Pode me ajudar?' ) ); ?>">Pedir ajuda no WhatsApp</a> <a class="claro" href="<?php echo esc_url( ezpl_link() ); ?>">Ver todos os imóveis</a></p>
			</div>
		<?php endif; ?>
	</div>
<?php else :
	$capa = null;
	foreach ( $todos as $i ) {
		if ( has_post_thumbnail( $i['id'] ) ) {
			$capa = $i;
			break;
		}
	}
	$recentes = array();
	foreach ( $todos as $i ) {
		if ( ( ! $capa || $i['id'] !== $capa['id'] ) && has_post_thumbnail( $i['id'] ) ) {
			$recentes[] = $i;
		}
		if ( 6 === count( $recentes ) ) {
			break;
		}
	}
	?>
	<section class="abre"><div class="larg">
		<div class="chamada">
			<h1><?php echo esc_html( $c['titulo'] ); ?></h1>
			<p><?php echo esc_html( $c['sub'] ); ?></p>
		</div>
		<?php $formulario( $f ); ?>
		<?php if ( $capa ) : ?>
		<a class="capa" href="<?php echo esc_url( get_permalink( $capa['id'] ) ); ?>">
			<?php echo get_the_post_thumbnail( $capa['id'], 'large', array( 'loading' => 'eager', 'fetchpriority' => 'high', 'data-no-lazy' => '1', 'class' => 'skip-lazy', 'alt' => $capa['nome'], 'sizes' => '(max-width:980px) 92vw, 560px' ) ); ?>
			<span><strong><?php echo esc_html( $capa['nome'] ); ?></strong> <?php echo esc_html( implode( ', ', array_filter( array( $capa['bairro'], ezpl_dorms_texto( $capa['d'] ), $capa['area'] ) ) ) ); ?></span>
		</a>
		<?php endif; ?>
	</div></section>

	<section class="larg">
		<h2>Chegaram agora</h2>
		<ul class="grade"><?php foreach ( $recentes as $i ) { $cartao( $i ); } ?></ul>
		<p class="mais"><a class="botao" href="<?php echo esc_url( ezpl_link() ); ?>">Ver os <?php echo esc_html( number_format_i18n( count( $todos ) ) ); ?> imóveis</a></p>
	</section>

	<section class="regioes"><div class="larg">
		<h2>Procure por região</h2>
		<ul class="zonas">
		<?php $nz = ezpl_contar( $todos, 'zona' ); foreach ( $zonas as $s => $n ) : if ( isset( $nz[ $s ] ) ) : ?>
			<li><a href="<?php echo esc_url( ezpl_link( array( 'regiao' => $s ) ) ); ?>"><strong><?php echo esc_html( $n ); ?></strong> <span><?php echo (int) $nz[ $s ]; ?> <?php echo 1 === $nz[ $s ] ? 'imóvel' : 'imóveis'; ?></span></a></li>
		<?php endif; endforeach; ?>
		</ul>
		<h3>Bairros com mais opções</h3>
		<ul class="bairros">
		<?php foreach ( array_slice( $bairros, 0, 12, true ) as $s => $b ) : ?>
			<li><a href="<?php echo esc_url( ezpl_link( array( 'bairro' => $s ) ) ); ?>"><?php echo esc_html( $b['nome'] ); ?></a></li>
		<?php endforeach; ?>
		</ul>
	</div></section>

	<?php if ( $ez ) : ?>
	<section class="larg">
		<h2>Quem já comprou com a gente</h2>
		<div class="falas">
			<blockquote><p>Não tenho palavras para descrever, nos atenderam da melhor forma possível sendo totalmente transparentes.</p><footer>Victor e Thayná, Santo Amaro</footer></blockquote>
			<blockquote><p>Desde o início foi super atenciosa, sempre esclarecendo todas as dúvidas e nos atendendo super bem!</p><footer>Luana e Maurício, Vila Sônia</footer></blockquote>
			<blockquote><p>Nosso muito obrigado pelo empenho para que o nosso sonho se realizasse.</p><footer>Lucas e Natasha, Parque Maria Helena</footer></blockquote>
		</div>
	</section>
	<?php else :
		$faq = array(
			'Como funciona o atendimento do Eliezio Souza?'         => 'Atendo compradores e investidores em São Paulo, do primeiro contato à entrega das chaves: entendo seu objetivo, faço a simulação de financiamento, apresento as opções que cabem no seu orçamento e acompanho a visita, a análise de crédito e o contrato.',
			'Vocês trabalham com apartamentos na planta e prontos?' => 'Sim. O site reúne lançamentos, imóveis em obras e prontos para morar das principais incorporadoras de São Paulo, com fotos, plantas, localização e lazer de cada empreendimento.',
			'Posso comprar pelo Minha Casa Minha Vida?'             => 'Muitos empreendimentos têm unidades HIS e HMP, que podem ser financiadas com as condições do programa, uso do FGTS e composição de renda. Eu verifico o seu enquadramento antes de qualquer reserva.',
			'Os preços estão no site?'                              => 'Os valores mudam com frequência, por isso a maioria das páginas traz "Consulte um corretor". Chame no WhatsApp para receber a tabela vigente do empreendimento que você gostou.',
			'O atendimento tem custo para o comprador?'             => 'Não. A consultoria, a simulação e o acompanhamento até a assinatura são gratuitos para quem compra.',
		);
		?>
	<section class="larg duas">
		<div>
			<h2>Por que comprar com o Eliezio Souza</h2>
			<p>Sou corretor de imóveis credenciado, com mais de 6 anos ajudando famílias e investidores a encontrar o imóvel certo em São Paulo. Antes da visita, entendo o seu objetivo, faço a simulação de financiamento com renda, FGTS e possível subsídio e apresento só as opções que cabem no seu orçamento.</p>
			<p>Depois, acompanho a escolha da unidade, a análise de crédito, a assinatura do contrato e a entrega das chaves. Trabalho com incorporadoras como Plano&amp;Plano, Cury, Vivaz, Metrocasa, Maskan, Vitacon, Tegra, EZTEC e Cyrela.</p>
		</div>
		<div>
			<h2>Perguntas frequentes</h2>
			<?php foreach ( $faq as $p => $r ) : ?>
			<details><summary><?php echo esc_html( $p ); ?></summary><p><?php echo esc_html( $r ); ?></p></details>
			<?php endforeach; ?>
		</div>
	</section>
		<?php
		if ( false === strpos( $topo . $rodape, 'FAQPage' ) ) {
			$ld = array( '@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => array() );
			foreach ( $faq as $p => $r ) {
				$ld['mainEntity'][] = array( '@type' => 'Question', 'name' => $p, 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $r ) );
			}
			echo '<script type="application/ld+json">' . wp_json_encode( $ld ) . '</script>';
		}
	endif;

	$posts = get_posts( array( 'numberposts' => 3, 'post_status' => 'publish', 'suppress_filters' => true ) );
	if ( $posts ) : ?>
	<section class="larg">
		<h2>Do blog</h2>
		<ul class="blog">
		<?php foreach ( $posts as $p ) : ?>
			<li><a href="<?php echo esc_url( get_permalink( $p ) ); ?>"><?php echo esc_html( get_the_title( $p ) ); ?></a></li>
		<?php endforeach; ?>
		</ul>
		<p><a href="<?php echo esc_url( ezpl_url( $c['blog'] ) ); ?>">Ver todos os textos</a></p>
	</section>
	<?php endif; ?>
<?php endif; ?>

	<section class="contato" id="contato"><div class="larg">
		<div>
			<h2>Conte o que você procura</h2>
			<p>Região, número de dormitórios e valor de entrada já bastam para começar.</p>
		</div>
		<p><a class="botao" href="<?php echo esc_url( ezpl_wa( $oi ) ); ?>">Chamar no WhatsApp</a></p>
	</div></section>
</main>

<footer class="pe"><div class="larg">
	<p><?php echo esc_html( $c['creci'] ); ?></p>
	<ul>
		<li><a href="<?php echo esc_url( ezpl_wa( $oi ) ); ?>">WhatsApp <?php echo esc_html( ezpl_fone( $c['whats'] ) ); ?></a></li>
		<li><a href="https://www.instagram.com/<?php echo esc_attr( $c['insta'] ); ?>/">Instagram @<?php echo esc_html( $c['insta'] ); ?></a></li>
		<?php if ( $c['email'] ) : ?><li><a href="mailto:<?php echo esc_attr( $c['email'] ); ?>"><?php echo esc_html( $c['email'] ); ?></a></li><?php endif; ?>
		<?php foreach ( $c['rodape'] as $n => $u ) : ?><li><a href="<?php echo esc_url( ezpl_url( $u ) ); ?>"><?php echo esc_html( $n ); ?></a></li><?php endforeach; ?>
	</ul>
</div></footer>
<p class="fixo"><a href="<?php echo esc_url( ezpl_wa( $oi ) ); ?>">Chamar no WhatsApp</a></p>
<?php echo $rodape; // phpcs:ignore ?>

</body>
</html>
