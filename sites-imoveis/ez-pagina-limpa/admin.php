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
	if ( 'ativar' === $acao && ! $erro ) {
		update_option( 'ezpl_no_ar', '1' );
	} elseif ( 'voltar' === $acao ) {
		update_option( 'ezpl_no_ar', '0' );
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
	$no_ar = ezpl_no_ar();
	?>
	<p style="font-size:15px"><strong>Agora os visitantes veem: <?php echo $no_ar ? 'a página nova' : 'a página antiga'; ?>.</strong></p>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
		<input type="hidden" name="action" value="ezpl_salvar">
		<?php wp_nonce_field( 'ezpl_salvar' ); ?>
		<p><label for="ezpl-whats"><strong>WhatsApp da página nova</strong></label><br>
		<input id="ezpl-whats" name="whats" type="tel" class="regular-text" value="<?php echo esc_attr( ezpl_fone( $c['whats'] ) ); ?>"></p>
		<p>
			<a class="button" target="_blank" href="<?php echo esc_url( add_query_arg( 'ez_previa', '1', home_url( '/' ) ) ); ?>">Ver prévia</a>
			<button class="button" name="acao" value="salvar">Salvar número</button>
			<?php if ( $no_ar ) : ?>
				<button class="button button-primary" name="acao" value="voltar">Voltar para a página antiga</button>
			<?php else : ?>
				<button class="button button-primary" name="acao" value="ativar">Colocar a página nova no ar</button>
			<?php endif; ?>
		</p>
	</form>
	<p>A prévia só abre para administradores. A página antiga continua guardada, sem nenhuma mudança.</p>
	</div>
	<?php
}

// Imóvel novo, editado ou apagado: a lista da página é refeita.
foreach ( array( 'save_post_estate_property', 'save_post_property', 'trashed_post', 'untrashed_post', 'deleted_post' ) as $ezpl_g ) {
	add_action( $ezpl_g, function () {
		delete_transient( 'ezpl_indice' );
	} );
}
