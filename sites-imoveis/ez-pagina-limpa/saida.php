<?php
/** Imprime a página que já foi montada com sucesso. */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
echo $GLOBALS['ezpl_html']; // phpcs:ignore -- montado e escapado em pagina.php
