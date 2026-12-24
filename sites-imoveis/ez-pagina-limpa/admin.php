<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_menu', function () {
	add_options_page( 'Página Limpa', 'Página Limpa', 'manage_options', 'ez-pagina-limpa', 'ezpl_tela' );
} );

add_filter( 'plugin_action_links_' . plugin_basename( EZPL_DIR . 'ez-pagina-limpa.php' ), function ( $links ) {
	array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=ez-pagina-limpa' ) ) . '">Configurar</a>' );
	return $links;
} );

function ezpl_limpar_cache() {
	delete_transient( 'ezpl_indice' );
	if ( function_exists( 'rocket_clean_domain' ) ) {
		rocket_clean_domain();
	}
}
register_deactivation_hook( EZPL_DIR . 'ez-pagina-limpa.php', 'ezpl_limpar_cache' );

add_action( 'admin_post_ezpl_salvar', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Sem permissão.' );
	}
	check_admin_referer( 'ezpl_salvar' );
	$whats = isset( $_POST['whats'] ) ? preg_replace( '/\D/', '', wp_unslash( $_POST['whats'] ) ) : '';
	if ( 12 <= strlen( $whats ) && 0 === strpos( $whats, '55' ) ) {
		$whats = substr( $whats, 2 );
	}
	$erro = 10 > strlen( $whats ) || 11 < strlen( $whats );
	if ( ! $erro ) {
		update_option( 'ezpl_whats', $whats );
	}
	$acao = isset( $_POST['acao'] ) ? sanitize_key( $_POST['acao'] ) : '';
	$email = isset( $_POST['email'] ) ? sanitize_email( wp_unslash( $_POST['email'] ) ) : '';
	if ( $email ) {
		update_option( 'ezpl_email', $email );
	}
	update_option( 'ezpl_trocar', isset( $_POST['trocar'] ) ? '1' : '0' );
	$acoes = array(
		'ativar'          => array( 'ezpl_no_ar', '1' ),
		'voltar'          => array( 'ezpl_no_ar', '0' ),
		'ativar_imoveis'  => array( 'ezpl_imoveis', '1' ),
		'voltar_imoveis'  => array( 'ezpl_imoveis', '0' ),
	);
	if ( isset( $acoes[ $acao ] ) && ( ! $erro || '0' === $acoes[ $acao ][1] ) ) {
		update_option( $acoes[ $acao ][0], $acoes[ $acao ][1] );
	}
	ezpl_limpar_cache();
	wp_safe_redirect( admin_url( 'options-general.php?page=ez-pagina-limpa&' . ( $erro ? 'erro=1' : 'ok=1' ) ) );
	exit;
} );

function ezpl_tela() {
	$c = ezpl_config();
	echo '<div class="wrap"><h1>Página Limpa</h1>';
	if ( null === $c ) {
		echo '<p>Não encontrei o cadastro de imóveis deste site (WPResidence ou RealHomes). Nada foi alterado.</p></div>';
		return;
	}
	if ( isset( $_GET['ok'] ) ) {
		echo '<div class="notice notice-success"><p>Pronto, salvo.</p></div>';
	}
	if ( isset( $_GET['erro'] ) ) {
		echo '<div class="notice notice-error"><p>O WhatsApp precisa ter DDD e número, por exemplo (11) 97111-8620.</p></div>';
	}
	$partes = array(
		array( 'Página inicial e busca', ezpl_no_ar(), '', home_url( '/' ) ),
		array( 'Páginas de imóvel, regiões e bairros', ezpl_imoveis_no_ar(), '_imoveis', '' ),
	);
	$idx = ezpl_indice();
	if ( $idx ) {
		$partes[1][3] = get_permalink( $idx[0]['id'] );
	}
	?>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="ezpl_salvar">
		<?php wp_nonce_field( 'ezpl_salvar' ); ?>
		<table class="form-table" role="presentation">
		<?php foreach ( $partes as $p ) : ?>
			<tr><th scope="row"><?php echo esc_html( $p[0] ); ?></th><td>
				<p><strong>Os visitantes veem a versão <?php echo $p[1] ? 'nova' : 'antiga'; ?>.</strong></p>
				<p><?php if ( $p[3] ) : ?><a class="button" target="_blank" href="<?php echo esc_url( add_query_arg( 'ez_previa', '1', $p[3] ) ); ?>">Ver prévia</a><?php endif; ?>
				<button class="button button-primary" name="acao" value="<?php echo $p[1] ? 'voltar' : 'ativar'; echo esc_attr( $p[2] ); ?>"><?php echo $p[1] ? 'Voltar para a versão antiga' : 'Colocar a versão nova no ar'; ?></button></p>
			</td></tr>
		<?php endforeach; ?>
			<tr><th scope="row"><label for="ezpl-whats">WhatsApp</label></th><td>
				<input id="ezpl-whats" name="whats" type="tel" class="regular-text" value="<?php echo esc_attr( ezpl_fone( $c['whats'] ) ); ?>">
				<p><label><input type="checkbox" name="trocar" value="1" <?php checked( get_option( 'ezpl_trocar', '1' ), '1' ); ?>> Mostrar este número também no texto dos imóveis, no lugar de (11) 94087-3190 e (11) 94276-6861</label></p>
			</td></tr>
			<tr><th scope="row"><label for="ezpl-email">E-mail que recebe os contatos</label></th><td>
				<input id="ezpl-email" name="email" type="email" class="regular-text" value="<?php echo esc_attr( ezpl_email() ); ?>">
				<p class="description">Todo contato também fica salvo em <a href="<?php echo esc_url( admin_url( 'edit.php?post_type=ezpl_contato' ) ); ?>">Contatos do site</a>.</p>
			</td></tr>
		</table>
		<p><button class="button" name="acao" value="salvar">Salvar WhatsApp e e-mail</button></p>
	</form>
	<p>A prévia só abre para administradores. As páginas antigas continuam guardadas, sem nenhuma mudança.</p>
	</div>
	<?php
}

// Imóvel novo, editado ou apagado: a lista da página é refeita.
foreach ( array( 'save_post_estate_property', 'save_post_property', 'trashed_post', 'untrashed_post', 'deleted_post' ) as $ezpl_g ) {
	add_action( $ezpl_g, function () {
		delete_transient( 'ezpl_indice' );
	} );
}
