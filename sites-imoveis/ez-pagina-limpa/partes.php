<?php
/** Pedaços de tela usados em mais de uma página. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function ezpl_cartao( $i, $tag = 'h3' ) {
	$etapas = ezpl_etapas();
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
		<a href="<?php echo esc_url( ezpl_pl( $i['id'] ) ); ?>">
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
}

function ezpl_formulario( $f ) {
	$todos  = ezpl_indice();
	$zonas  = ezpl_zonas();
	$etapas = ezpl_etapas();
	$az     = ezpl_bairros();
	ksort( $az );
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
}

/** Nome e telefone. O contato fica salvo no painel e segue por e-mail. */
function ezpl_form_contato( $assunto = '', $id = 'c' ) {
	$c = ezpl_config();
	$p = 'ez' === $c['site'] ? '/politica-de-privacidade/' : '/politica-de-privacidade';
	?>
	<form class="ligar" method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="ezpl_contato">
		<input type="hidden" name="ez_assunto" value="<?php echo esc_attr( $assunto ); ?>">
		<input type="hidden" name="ez_pagina" value="<?php echo is_singular() && ! is_front_page() ? (int) get_queried_object_id() : 0; ?>">
		<p class="oculto" aria-hidden="true"><label>Não preencha <input name="ez_site" tabindex="-1" autocomplete="off"></label></p>
		<p><label for="<?php echo esc_attr( $id ); ?>-n">Nome</label><input id="<?php echo esc_attr( $id ); ?>-n" name="ez_nome" required maxlength="80" autocomplete="name"></p>
		<p><label for="<?php echo esc_attr( $id ); ?>-t">Telefone com DDD</label><input id="<?php echo esc_attr( $id ); ?>-t" name="ez_fone" type="tel" required maxlength="25" autocomplete="tel"></p>
		<button type="submit">Pedir contato</button>
		<p class="lgpd">Seus dados são usados só para responder este pedido. <a href="<?php echo esc_url( home_url( $p ) ); ?>">Política de privacidade</a></p>
	</form>
	<?php
}
