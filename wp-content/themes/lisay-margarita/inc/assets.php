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
			'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter+Tight:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap',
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

		wp_enqueue_script(
			'lisay-animated-smoke',
			LISAY_THEME_URI . '/assets/js/animated-smoke.js',
			array(),
			lisay_asset_version( 'assets/js/animated-smoke.js' ),
			true
		);

		wp_enqueue_script(
			'lisay-messengers',
			LISAY_THEME_URI . '/assets/js/messengers.js',
			array(),
			lisay_asset_version( 'assets/js/messengers.js' ),
			true
		);

		wp_enqueue_script(
			'lisay-cookie-consent',
			LISAY_THEME_URI . '/assets/js/cookie-consent.js',
			array(),
			lisay_asset_version( 'assets/js/cookie-consent.js' ),
			true
		);

		if ( function_exists( 'is_product' ) && is_product() ) {
			wp_enqueue_script(
				'lisay-product-mobile-hero',
				LISAY_THEME_URI . '/assets/js/product-mobile-hero.js',
				array(),
				lisay_asset_version( 'assets/js/product-mobile-hero.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-product-lightbox',
				LISAY_THEME_URI . '/assets/js/product-lightbox.js',
				array(),
				lisay_asset_version( 'assets/js/product-lightbox.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-product-specs',
				LISAY_THEME_URI . '/assets/js/product-specs.js',
				array(),
				lisay_asset_version( 'assets/js/product-specs.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-faq',
				LISAY_THEME_URI . '/assets/js/faq.js',
				array(),
				lisay_asset_version( 'assets/js/faq.js' ),
				true
			);
		}

		if ( function_exists( 'is_cart' ) && is_cart() && WC()->cart && ! WC()->cart->is_empty() ) {
			wp_enqueue_script(
				'lisay-cart-page',
				LISAY_THEME_URI . '/assets/js/cart-page.js',
				array(),
				lisay_asset_version( 'assets/js/cart-page.js' ),
				true
			);
		}

		if ( function_exists( 'is_checkout' ) && is_checkout() && ! is_wc_endpoint_url( 'order-received' ) ) {
			wp_enqueue_script(
				'lisay-checkout-draft',
				LISAY_THEME_URI . '/assets/js/checkout-draft.js',
				array(),
				lisay_asset_version( 'assets/js/checkout-draft.js' ),
				true
			);
		}

		if ( is_page( 'contacts' ) ) {
			wp_enqueue_script(
				'lisay-contact-email-or-phone',
				LISAY_THEME_URI . '/assets/js/contact-email-or-phone.js',
				array(),
				lisay_asset_version( 'assets/js/contact-email-or-phone.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-contact-text-validate',
				LISAY_THEME_URI . '/assets/js/contact-text-validate.js',
				array(),
				lisay_asset_version( 'assets/js/contact-text-validate.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-contact-feedback',
				LISAY_THEME_URI . '/assets/js/contact-feedback.js',
				array( 'lisay-contact-email-or-phone', 'lisay-contact-text-validate' ),
				lisay_asset_version( 'assets/js/contact-feedback.js' ),
				true
			);
			wp_add_inline_script(
				'lisay-contact-feedback',
				'window.lisayContactForm = ' . wp_json_encode( lisay_contact_form_client_config() ) . ';',
				'before'
			);
		}

		if ( is_front_page() ) {
			wp_enqueue_script(
				'lisay-home-chrome',
				LISAY_THEME_URI . '/assets/js/home-chrome.js',
				array(),
				lisay_asset_version( 'assets/js/home-chrome.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-faq',
				LISAY_THEME_URI . '/assets/js/faq.js',
				array(),
				lisay_asset_version( 'assets/js/faq.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-mission-hover',
				LISAY_THEME_URI . '/assets/js/mission-hover.js',
				array(),
				lisay_asset_version( 'assets/js/mission-hover.js' ),
				true
			);
			wp_enqueue_script(
				'lisay-expand-image',
				LISAY_THEME_URI . '/assets/js/expand-image.js',
				array(),
				lisay_asset_version( 'assets/js/expand-image.js' ),
				true
			);
		}
	}
);