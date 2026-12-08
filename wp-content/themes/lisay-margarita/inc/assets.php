<?php
/**
 * Enqueue theme assets.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * @param string $relative Path under theme root.
 */
function lisay_asset_version( string $relative ): string {
	$path = LISAY_THEME_DIR . '/' . ltrim( $relative, '/' );
	if ( is_readable( $path ) ) {
		return (string) filemtime( $path );
	}
	return LISAY_THEME_VERSION;
}

add_action(
	'wp_enqueue_scripts',
	static function (): void {
		wp_enqueue_style(
			'lisay-fonts',
			'https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap',
			array(),
			null
		);

		wp_enqueue_style(
			'lisay-tokens',
			LISAY_THEME_URI . '/assets/css/tokens.css',
			array( 'lisay-fonts' ),
			lisay_asset_version( 'assets/css/tokens.css' )
		);
		wp_enqueue_style(
			'lisay-main',
			LISAY_THEME_URI . '/assets/css/main.css',
			array( 'lisay-tokens' ),
			lisay_asset_version( 'assets/css/main.css' )
		);

		wp_enqueue_script(
			'lisay-header',
			LISAY_THEME_URI . '/assets/js/header.js',
			array(),
			lisay_asset_version( 'assets/js/header.js' ),
			true
		);
	}
);