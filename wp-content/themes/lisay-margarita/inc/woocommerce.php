<?php
/**
 * WooCommerce: shop support, Belpost + payment notes.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'after_setup_theme',
	static function (): void {
		add_theme_support(
			'woocommerce',
			array(
				'thumbnail_image_width' => 480,
				'single_image_width'    => 720,
			)
		);
		add_theme_support( 'wc-product-gallery-zoom' );
		add_theme_support( 'wc-product-gallery-lightbox' );
		add_theme_support( 'wc-product-gallery-slider' );
	}
);

/**
 * Thank-you: payment gateway + Belpost tracking come from Woo plugins / API keys.
 */
add_action(
	'woocommerce_thankyou',
	static function (): void {
		echo '<p class="lisay-order-note">' . esc_html__(
			'Оплата обрабатывается платёжным шлюзом WooCommerce (API). Физические отправления — Белпочта; трек появится в заказе после передачи в службу доставки. Виртуальные услуги доставки не требуют.',
			'lisay-margarita'
		) . '</p>';
	},
	5
);
