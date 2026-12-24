<?php
/** Contato e rodapé comuns. Usa $rodape e, na página de imóvel, $assunto. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$assunto = isset( $assunto ) ? $assunto : '';
$oi      = $assunto ? 'Olá! Quero informações sobre o ' . $assunto . '.' : ezpl_ola();
?>
	<section class="contato" id="contato"><div class="larg">
		<div>
			<h2><?php echo $assunto ? 'Receba valores e plantas do ' . esc_html( $assunto ) : 'Conte o que você procura'; ?></h2>
			<p><?php echo $assunto ? 'A tabela muda todo mês. Peça a versão atual.' : 'Região, número de dormitórios e valor de entrada já bastam para começar.'; ?></p>
			<p><a class="botao" href="<?php echo esc_url( ezpl_wa( $oi ) ); ?>">Chamar no WhatsApp</a></p>
		</div>
		<div>
			<h3><?php echo 'ez' === $c['site'] ? 'Prefere que a gente ligue?' : 'Prefere que eu ligue?'; ?></h3>
			<?php ezpl_form_contato( $assunto, 'pe' ); ?>
		</div>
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
