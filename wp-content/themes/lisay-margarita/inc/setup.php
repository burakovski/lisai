<?php
/**
 * Theme supports and menus.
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
		load_theme_textdomain( 'lisay-margarita', LISAY_THEME_DIR . '/languages' );

		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support(
			'html5',
			array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
		);
		add_theme_support( 'responsive-embeds' );
		add_theme_support( 'align-wide' );
		add_theme_support( 'wp-block-styles' );

		register_nav_menus(
			array(
				'primary' => __( 'Основное меню', 'lisay-margarita' ),
				'footer'  => __( 'Меню в подвале', 'lisay-margarita' ),
			)
		);
	}
);

add_filter(
	'body_class',
	static function ( array $classes ): array {
		if ( ! is_front_page() && ! is_page( 'contacts' ) ) {
			$classes[] = 'pt-[5.25rem]';
		}
		if ( is_page( 'contacts' ) ) {
			$classes[] = 'lisay-page-contacts';
		}
		return $classes;
	}
);

add_action(
	'widgets_init',
	static function (): void {
		register_sidebar(
			array(
				'name'          => __( 'Валюта в шапке (CURCY)', 'lisay-margarita' ),
				'id'            => 'header-currency',
				'description'   => __( 'Слот под виджет CURCY WooCommerce Multi Currency.', 'lisay-margarita' ),
				'before_widget' => '<div class="lisay-currency-widget">',
				'after_widget'  => '</div>',
				'before_title'  => '<span class="sr-only">',
				'after_title'   => '</span>',
			)
		);
	}
);
