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

define( 'LISAY_THEME_VERSION', '0.4.0' );
define( 'LISAY_THEME_DIR', get_template_directory() );
define( 'LISAY_THEME_URI', get_template_directory_uri() );

require_once LISAY_THEME_DIR . '/inc/helpers.php';
require_once LISAY_THEME_DIR . '/inc/home-content.php';
require_once LISAY_THEME_DIR . '/inc/contacts-content.php';
require_once LISAY_THEME_DIR . '/inc/contact-form.php';
require_once LISAY_THEME_DIR . '/inc/icons.php';
require_once LISAY_THEME_DIR . '/inc/setup.php';
require_once LISAY_THEME_DIR . '/inc/assets.php';
require_once LISAY_THEME_DIR . '/inc/customizer.php';
require_once LISAY_THEME_DIR . '/inc/woocommerce.php';
if ( class_exists( 'WooCommerce' ) ) {
	require_once LISAY_THEME_DIR . '/inc/woo-shop.php';
	require_once LISAY_THEME_DIR . '/inc/woo-cart-checkout.php';
	require_once LISAY_THEME_DIR . '/inc/cart-fragments.php';
}
