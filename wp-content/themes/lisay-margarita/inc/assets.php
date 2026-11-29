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

add_action(
	'wp_enqueue_scripts',
	static function (): void {
		wp_enqueue_style(
			'lisay-tokens',
			LISAY_THEME_URI . '/assets/css/tokens.css',
			array(),
			LISAY_THEME_VERSION
		);
		wp_enqueue_style(
			'lisay-main',
			LISAY_THEME_URI . '/assets/css/main.css',
			array( 'lisay-tokens' ),
			LISAY_THEME_VERSION
		);
	}
);
