<?php
/**
 * Portada de manyobra.cl.
 *
 * El contenido vive en /obra/index.html (se publica con cada push a master).
 * Aquí solo se le agrega lo propio de la portada: medición y datos para buscadores.
 *
 * Para volver a la portada de antes: dejar en este archivo solo la línea del require.
 */
$pagina = @file_get_contents(ABSPATH . 'obra/index.html');
$marca  = '<meta name="robots" content="noindex">';

if (!$pagina || strpos($pagina, $marca) === false) {
    require get_template_directory() . '/portada-anterior.php';
    return;
}

ob_start();
require get_template_directory() . '/portada-head.php';
$pagina = str_replace($marca, ob_get_clean(), $pagina);
$pagina = preg_replace('~<title>.*?</title>~s', '<title>Marketing para empresas de construcción en Chile | Manyobra</title>', $pagina, 1);
$pagina = preg_replace('~<meta name="claude:search"[^>]*>\s*~', '', $pagina, 1);
echo $pagina;
