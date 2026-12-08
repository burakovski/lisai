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

remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );

add_filter(
	'loop_shop_columns',
	static function (): int {
		return 3;
	}
);

add_filter(
	'woocommerce_product_loop_start',
	static function ( string $html ): string {
		return '<ul class="products mt-12 grid list-none gap-10 p-0 md:mt-16 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">';
	}
);

add_filter(
	'woocommerce_product_loop_end',
	static function (): string {
		return '</ul>';
	}
);

add_filter(
	'woocommerce_enqueue_styles',
	static function ( array $styles ): array {
		unset( $styles['woocommerce-general'], $styles['woocommerce-layout'], $styles['woocommerce-smallscreen'] );
		return $styles;
	}
);

add_filter(
	'woocommerce_checkout_fields',
	static function ( array $fields ): array {
		if ( isset( $fields['billing']['billing_company'] ) ) {
			unset( $fields['billing']['billing_company'] );
		}
		if ( isset( $fields['shipping']['shipping_company'] ) ) {
			unset( $fields['shipping']['shipping_company'] );
		}
		return $fields;
	}
);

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
