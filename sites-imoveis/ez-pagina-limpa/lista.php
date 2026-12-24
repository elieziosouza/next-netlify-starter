<?php
/** Lista de uma região, bairro, fase ou tipo. A paginação é a do próprio site. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

global $wp_query;
$termo = is_tax() ? get_queried_object() : null;
$itens = array();
foreach ( $wp_query->posts as $p ) {
	$x = ezpl_item( $p );
	if ( ! $x['vendido'] ) {
		$itens[] = $x;
	}
}
$f = ezpl_filtros();
if ( $termo ) {
	$s       = sanitize_title( $termo->name );
	$bairros = ezpl_bairros();
	if ( isset( ezpl_zonas()[ $s ] ) ) {
		$f['regiao'] = $s;
	} elseif ( isset( $bairros[ $s ] ) ) {
		$f['bairro'] = $s;
	}
}
$sobre = $termo && ! is_paged() ? ezpl_trocar_fone( term_description( $termo ) ) : '';
$pags  = (int) $wp_query->max_num_pages;
$pg    = max( 1, (int) get_query_var( 'paged' ) );

$topo   = ezpl_capturar( 'wp_head' );
$rodape = ezpl_capturar( 'wp_footer' );
require EZPL_DIR . 'cabeca.php';
?>
<main id="conteudo">
	<div class="larg resultado">
		<h1><?php echo esc_html( $termo ? 'Imóveis: ' . html_entity_decode( $termo->name, ENT_QUOTES, 'UTF-8' ) : 'Todos os imóveis' ); ?></h1>
		<?php ezpl_formulario( $f ); ?>
		<p class="conta"></p>
		<?php if ( $itens ) : ?>
			<ul class="grade"><?php foreach ( $itens as $i ) { ezpl_cartao( $i, 'h2' ); } ?></ul>
			<?php if ( $pags > 1 ) : ?>
			<nav class="paginas" aria-label="Páginas">
				<?php if ( $pg > 1 ) : ?><a href="<?php echo esc_url( get_pagenum_link( $pg - 1, false ) ); ?>">Anterior</a><?php endif; ?>
				<span>Página <?php echo (int) $pg; ?> de <?php echo (int) $pags; ?></span>
				<?php if ( $pg < $pags ) : ?><a href="<?php echo esc_url( get_pagenum_link( $pg + 1, false ) ); ?>">Próxima</a><?php endif; ?>
			</nav>
			<?php endif; ?>
		<?php else : ?>
			<div class="vazio"><h2>Nenhum imóvel aqui no momento</h2><p><a class="botao" href="<?php echo esc_url( ezpl_link() ); ?>">Ver todos os imóveis</a></p></div>
		<?php endif; ?>
		<?php if ( trim( wp_strip_all_tags( $sobre ) ) ) : ?><div class="texto sobre"><?php echo wp_kses_post( $sobre ); ?></div><?php endif; ?>
	</div>
<?php
require EZPL_DIR . 'pe.php';
