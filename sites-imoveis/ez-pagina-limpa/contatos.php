<?php
/** Pedidos de contato: salvos no painel e enviados por e-mail. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', function () {
	$so_admin = 'manage_options';
	register_post_type( 'ezpl_contato', array(
		'labels'              => array(
			'name'          => 'Contatos do site',
			'singular_name' => 'Contato',
			'edit_item'     => 'Contato',
			'not_found'     => 'Nenhum contato ainda.',
		),
		'public'              => false,
		'show_ui'             => true,
		'show_in_rest'        => false,
		'exclude_from_search' => true,
		'menu_icon'           => 'dashicons-phone',
		'supports'            => array( 'title', 'editor' ),
		'capabilities'        => array(
			'edit_post'              => $so_admin,
			'read_post'              => $so_admin,
			'delete_post'            => $so_admin,
			'edit_posts'             => $so_admin,
			'edit_others_posts'      => $so_admin,
			'delete_posts'           => $so_admin,
			'publish_posts'          => $so_admin,
			'read_private_posts'     => $so_admin,
			'create_posts'           => 'do_not_allow',
		),
		'map_meta_cap'        => false,
	) );
} );

function ezpl_email() {
	return get_option( 'ezpl_email', get_option( 'admin_email' ) );
}

function ezpl_receber_contato() {
	$ler = function ( $k, $max ) {
		return isset( $_POST[ $k ] ) && is_string( $_POST[ $k ] ) ? mb_substr( sanitize_text_field( wp_unslash( $_POST[ $k ] ) ), 0, $max ) : '';
	};
	// Sem nonce de propósito: as páginas ficam em cache e ele venceria.
	$nome = $ler( 'ez_nome', 80 );
	$fone = $ler( 'ez_fone', 25 );
	$dig  = strlen( preg_replace( '/\D/', '', $fone ) );
	$robo = '' !== $ler( 'ez_site', 50 );
	if ( ! $nome || $dig < 10 || $dig > 13 ) {
		wp_die( 'Faltou o nome ou o telefone com DDD. Volte e confira, por favor.', 'Confira os dados', array( 'response' => 400, 'back_link' => true ) );
	}
	$chave = 'ezpl_ip_' . md5( isset( $_SERVER['REMOTE_ADDR'] ) ? $_SERVER['REMOTE_ADDR'] : '' );
	$vezes = (int) get_transient( $chave );
	if ( $vezes >= 8 ) {
		wp_die( 'Recebemos vários pedidos seguidos. Chame no WhatsApp ' . esc_html( ezpl_fone( ezpl_config()['whats'] ) ) . '.', 'Aguarde um pouco', array( 'response' => 429, 'back_link' => true ) );
	}
	set_transient( $chave, $vezes + 1, HOUR_IN_SECONDS );
	if ( ! $robo ) {
		$pagina = absint( $ler( 'ez_pagina', 12 ) );
		$url    = $pagina && 'publish' === get_post_status( $pagina ) ? get_permalink( $pagina ) : home_url( '/' );
		$texto  = "Nome: $nome\nTelefone: $fone\nInteresse: " . ( $ler( 'ez_assunto', 120 ) ? $ler( 'ez_assunto', 120 ) : 'geral' ) . "\nPágina: $url";
		wp_insert_post( wp_slash( array(
			'post_type'    => 'ezpl_contato',
			'post_status'  => 'private',
			'post_title'   => $nome . ', ' . $fone,
			'post_content' => $texto,
		) ) );
		wp_mail( ezpl_email(), 'Contato pelo site: ' . $nome, $texto );
	}
	$obrigado = get_page_by_path( 'obrigado' );
	wp_safe_redirect( $obrigado && 'publish' === $obrigado->post_status ? get_permalink( $obrigado ) : add_query_arg( 'ez_ok', '1', home_url( '/' ) ), 303 );
	exit;
}
add_action( 'admin_post_nopriv_ezpl_contato', 'ezpl_receber_contato' );
add_action( 'admin_post_ezpl_contato', 'ezpl_receber_contato' );
