<?php
/**
 * WooCommerce cart fragment for header badge.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_filter(
	'woocommerce_add_to_cart_fragments',
	static function ( array $fragments ): array {
		if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
			return $fragments;
		}

		ob_start();
		get_template_part( 'template-parts/header', 'cart' );
		$fragments['div.lisay-header-cart'] = (string) ob_get_clean();

		return $fragments;
	}
);

add_filter(
	'woocommerce_add_to_cart_redirect',
	static function ( string $url ): string {
		if ( isset( $_REQUEST['lisay_buy_now'] ) && function_exists( 'wc_get_checkout_url' ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return (string) wc_get_checkout_url();
		}
		return $url;
	}
);