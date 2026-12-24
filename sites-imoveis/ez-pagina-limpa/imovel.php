<?php
/** Página de um imóvel. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

global $post;
$post = get_queried_object(); // phpcs:ignore
setup_postdata( $post );

$i       = ezpl_item( $post );
$d       = ezpl_imovel( $post->ID );
$etapas  = ezpl_etapas();
$titulo  = get_the_title( $post );
$assunto = $i['nome'];
$texto   = ezpl_texto( $post );
$topo    = ezpl_capturar( 'wp_head' );
$rodape  = ezpl_capturar( 'wp_footer' );
wp_reset_postdata();

$fatos = array_filter( array(
	'Dormitórios' => rtrim( str_replace( array( ' dorms.', ' dorm.' ), '', ezpl_dorms_texto( $i['d'] ) ) ),
	'Metragem'    => $i['area'],
	'Banheiros'   => $d['banhos'],
	'Vagas'       => $d['vagas'],
	'Fase'        => $i['vendido'] ? 'Vendido' : ( $i['etapa'] ? $etapas[ $i['etapa'] ] : '' ),
) );

$iguais = array();
foreach ( array( 'bs', 'zona' ) as $campo ) {
	foreach ( ezpl_indice() as $x ) {
		if ( count( $iguais ) < 3 && $i[ $campo ] && $x[ $campo ] === $i[ $campo ] && $x['id'] !== $post->ID && ! isset( $iguais[ $x['id'] ] ) && has_post_thumbnail( $x['id'] ) ) {
			$iguais[ $x['id'] ] = $x;
		}
	}
}
require EZPL_DIR . 'cabeca.php';
?>
<main id="conteudo" class="imovel">
	<div class="larg">
		<p class="volta"><a href="<?php echo esc_url( ezpl_link() ); ?>">Imóveis</a><?php if ( $i['bairro'] ) : ?> / <a href="<?php echo esc_url( ezpl_link( array( 'bairro' => $i['bs'] ) ) ); ?>"><?php echo esc_html( $i['bairro'] ); ?></a><?php endif; ?></p>
		<h1><?php echo esc_html( html_entity_decode( $titulo, ENT_QUOTES, 'UTF-8' ) ); ?></h1>
		<?php if ( $d['endereco'] || $i['bairro'] ) : ?><p class="onde"><?php echo esc_html( $d['endereco'] ? $d['endereco'] : $i['bairro'] ); ?></p><?php endif; ?>
	</div>

	<?php if ( $d['fotos'] ) : $total = count( $d['fotos'] ); ?>
	<div class="fotos<?php echo 1 === $total ? ' uma' : ''; ?>" tabindex="0" role="region" aria-label="Fotos do imóvel">
		<?php foreach ( $d['fotos'] as $n => $f ) : ?>
		<a href="<?php echo esc_url( wp_get_attachment_url( $f ) ); ?>" target="_blank" rel="noopener"><?php
			echo wp_get_attachment_image( $f, 'large', false, array(
				'loading'      => $n < 2 ? 'eager' : 'lazy',
				'data-no-lazy' => '1',
				'class'        => 'skip-lazy',
				'sizes'        => '(max-width:760px) 88vw, 700px',
				'alt'          => get_post_meta( $f, '_wp_attachment_image_alt', true ) ? get_post_meta( $f, '_wp_attachment_image_alt', true ) : $i['nome'] . ', foto ' . ( $n + 1 ),
			) );
		?></a>
		<?php endforeach; ?>
	</div>
	<?php if ( $total > 1 ) : ?><p class="larg dica"><?php echo (int) $total; ?> fotos. Deslize para o lado para ver todas.</p><?php endif; ?>
	<?php endif; ?>

	<div class="larg corpo">
		<div class="lado"><div class="painel">
			<p class="preco"><?php echo esc_html( $d['preco'] ); ?></p>
			<?php if ( $fatos ) : ?><dl><?php foreach ( $fatos as $n => $v ) : ?><div><dt><?php echo esc_html( $n ); ?></dt><dd><?php echo esc_html( $v ); ?></dd></div><?php endforeach; ?></dl><?php endif; ?>
			<a class="botao" href="<?php echo esc_url( ezpl_wa( 'Olá! Quero informações sobre o ' . $assunto . '.' ) ); ?>">Perguntar no WhatsApp</a>
			<?php if ( $d['mapa'] || $d['endereco'] ) : ?><p><a href="<?php echo esc_url( 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( $d['mapa'] ? $d['mapa'] : $d['endereco'] ) ); ?>" target="_blank" rel="noopener">Ver no mapa</a></p><?php endif; ?>
			<?php if ( $d['video'] ) : ?><p><a href="<?php echo esc_url( $d['video'] ); ?>" target="_blank" rel="noopener">Assistir ao vídeo</a></p><?php endif; ?>
			<?php if ( $d['agente'] ) : ?><p class="quem">Atendimento: <?php echo esc_html( $d['agente'] ); ?></p><?php endif; ?>
		</div></div>

		<div class="principal">
			<?php if ( $d['plantas'] ) : ?>
			<section>
				<h2>Plantas</h2>
				<ul class="plantas">
				<?php foreach ( $d['plantas'] as $p ) : ?>
					<li>
						<?php if ( $p['img'] ) : ?><a href="<?php echo esc_url( $p['img'] ); ?>" target="_blank" rel="noopener"><img class="skip-lazy" data-no-lazy="1" loading="lazy" src="<?php echo esc_url( $p['img'] ); ?>" alt="<?php echo esc_attr( $p['nome'] ? $p['nome'] : 'Planta' ); ?>"></a><?php endif; ?>
						<h3><?php echo esc_html( $p['nome'] ); ?></h3>
						<?php if ( $p['texto'] ) : ?><p><?php echo esc_html( wp_strip_all_tags( $p['texto'] ) ); ?></p><?php endif; ?>
					</li>
				<?php endforeach; ?>
				</ul>
			</section>
			<?php endif; ?>
			<?php if ( $d['extras'] ) : ?>
			<section>
				<h2>O que tem no condomínio</h2>
				<ul class="extras"><?php foreach ( $d['extras'] as $x ) : ?><li><?php echo esc_html( html_entity_decode( $x, ENT_QUOTES, 'UTF-8' ) ); ?></li><?php endforeach; ?></ul>
			</section>
			<?php endif; ?>
			<?php if ( trim( wp_strip_all_tags( $texto ) ) ) : ?>
			<section class="texto">
				<?php echo $texto; // phpcs:ignore -- conteúdo do próprio site, já filtrado pelo WordPress ?>

			</section>
			<?php endif; ?>
		</div>
	</div>

	<?php if ( $iguais ) : ?>
	<section class="larg">
		<h2>Outros imóveis na região</h2>
		<ul class="grade"><?php foreach ( $iguais as $x ) { ezpl_cartao( $x ); } ?></ul>
	</section>
	<?php endif; ?>
<?php
require EZPL_DIR . 'pe.php';
