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

$bairros = ezpl_bairros();

$topo   = ezpl_capturar( 'wp_head' );
$rodape = ezpl_capturar( 'wp_footer' );
require EZPL_DIR . 'cabeca.php';
?>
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
		<?php ezpl_formulario( $f ); ?>
		<p class="conta" role="status"><?php
			if ( $total ) {
				echo esc_html( 1 === $total ? '1 imóvel encontrado' : number_format_i18n( $total ) . ' imóveis encontrados' );
			}
		?></p>
		<?php if ( $total ) : ?>
			<ul class="grade"><?php foreach ( $pagina as $i ) { ezpl_cartao( $i, 'h2' ); } ?></ul>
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
		<?php ezpl_formulario( $f ); ?>
		<?php if ( $capa ) : ?>
		<a class="capa" href="<?php echo esc_url( ezpl_pl( $capa['id'] ) ); ?>">
			<?php echo get_the_post_thumbnail( $capa['id'], 'large', array( 'loading' => 'eager', 'fetchpriority' => 'high', 'data-no-lazy' => '1', 'class' => 'skip-lazy', 'alt' => $capa['nome'], 'sizes' => '(max-width:980px) 92vw, 560px' ) ); ?>
			<span><strong><?php echo esc_html( $capa['nome'] ); ?></strong> <?php echo esc_html( implode( ', ', array_filter( array( $capa['bairro'], ezpl_dorms_texto( $capa['d'] ), $capa['area'] ) ) ) ); ?></span>
		</a>
		<?php endif; ?>
	</div></section>

	<section class="larg">
		<h2>Chegaram agora</h2>
		<ul class="grade"><?php foreach ( $recentes as $i ) { ezpl_cartao( $i ); } ?></ul>
		<p class="mais"><a class="botao" href="<?php echo esc_url( ezpl_link() ); ?>">Ver os <?php echo esc_html( number_format_i18n( count( $todos ) ) ); ?> imóveis</a></p>
	</section>

	<section class="regioes"><div class="larg">
		<h2>Procure por região</h2>
		<ul class="zonas">
		<?php $nz = ezpl_contar( $todos, 'zona' ); foreach ( $zonas as $s => $n ) : if ( isset( $nz[ $s ] ) ) : ?>
			<li><a href="<?php echo esc_url( ezpl_link_local( 'regiao', $s, $nz[ $s ] ) ); ?>"><strong><?php echo esc_html( $n ); ?></strong> <span><?php echo (int) $nz[ $s ]; ?> <?php echo 1 === $nz[ $s ] ? 'imóvel' : 'imóveis'; ?></span></a></li>
		<?php endif; endforeach; ?>
		</ul>
		<h3>Bairros com mais opções</h3>
		<ul class="bairros">
		<?php foreach ( array_slice( $bairros, 0, 12, true ) as $s => $b ) : ?>
			<li><a href="<?php echo esc_url( ezpl_link_local( 'bairro', $s, $b['n'] ) ); ?>"><?php echo esc_html( $b['nome'] ); ?></a></li>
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
<?php
require EZPL_DIR . 'pe.php';
