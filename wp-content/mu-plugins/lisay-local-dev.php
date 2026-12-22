<?php
/**
 * Local Docker: fewer nags, no HTTPS requirement for Woo.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ( defined( 'WP_ENVIRONMENT_TYPE' ) && WP_ENVIRONMENT_TYPE === 'local' ) || ( defined( 'WP_DEBUG' ) && WP_DEBUG ) ) {
	add_filter( 'woocommerce_site_is_https', '__return_false' );
	add_filter( 'woocommerce_admin_features', static function ( array $features ): array {
		return array_values( array_diff( $features, array( 'homescreen' ) ) );
	} );
}