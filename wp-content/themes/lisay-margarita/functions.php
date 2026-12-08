<?php
/**
 * Lisay Margarita theme bootstrap.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'LISAY_THEME_VERSION', '0.2.0' );
define( 'LISAY_THEME_DIR', get_template_directory() );
define( 'LISAY_THEME_URI', get_template_directory_uri() );

require_once LISAY_THEME_DIR . '/inc/helpers.php';
require_once LISAY_THEME_DIR . '/inc/setup.php';
require_once LISAY_THEME_DIR . '/inc/assets.php';
require_once LISAY_THEME_DIR . '/inc/customizer.php';
require_once LISAY_THEME_DIR . '/inc/woocommerce.php';
if ( class_exists( 'WooCommerce' ) ) {
	require_once LISAY_THEME_DIR . '/inc/cart-fragments.php';
}
