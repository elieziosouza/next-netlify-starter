<?php
/** Topo comum a todas as páginas novas. Usa $topo, já capturado. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$c     = ezpl_config();
$oi    = ezpl_ola();
$corpo = ezpl_capturar( 'wp_body_open' );
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php if ( false === stripos( $topo, '<title' ) ) : ?><title><?php echo esc_html( wp_get_document_title() ); ?></title><?php endif; ?>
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
	<p class="previa">Prévia. <?php echo ( is_front_page() ? ezpl_no_ar() : ezpl_imoveis_no_ar() ) ? 'Esta página já está no ar.' : 'Os visitantes ainda veem a página antiga.'; ?> <a href="<?php echo esc_url( admin_url( 'options-general.php?page=ez-pagina-limpa' ) ); ?>">Voltar ao painel</a></p>
<?php endif; ?>

<?php if ( isset( $_GET['ez_ok'] ) ) : ?><p class="previa" role="status">Recebemos o seu contato. Obrigado!</p><?php endif; ?>
<header class="topo"><div class="larg">
	<a class="logo" href="<?php echo esc_url( ezpl_inicio() ); ?>"><img class="skip-lazy" data-no-lazy="1" src="<?php echo esc_url( home_url( $c['logo'] ) ); ?>" width="<?php echo (int) $c['logo_l']; ?>" height="<?php echo (int) $c['logo_a']; ?>" alt="<?php echo esc_attr( $c['nome'] ); ?>, página inicial"></a>
	<nav aria-label="Menu principal">
		<a href="<?php echo esc_url( ezpl_link() ); ?>">Imóveis</a>
		<?php foreach ( $c['menu'] as $n => $u ) : ?><a href="<?php echo esc_url( ezpl_url( $u ) ); ?>"><?php echo esc_html( $n ); ?></a><?php endforeach; ?>
	</nav>
	<a class="fone" href="<?php echo esc_url( ezpl_wa( $oi ) ); ?>"><span>WhatsApp </span><?php echo esc_html( ezpl_fone( $c['whats'] ) ); ?></a>
</div></header>

