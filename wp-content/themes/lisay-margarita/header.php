<?php
/**
 * Header.
 *
 * @package Lisay_Margarita
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'relative flex min-h-full flex-col antialiased' ); ?>>
<?php wp_body_open(); ?>
<?php get_template_part( 'template-parts/site', 'header' ); ?>