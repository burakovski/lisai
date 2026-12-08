<?php
/**
 * Theme helpers.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Customizer value with default.
 */
function lisay_theme_mod( string $key, string $default = '' ): string {
	$value = get_theme_mod( $key, $default );
	return is_string( $value ) ? $value : $default;
}

/**
 * Permalink for a page by slug or fallback path.
 */
function lisay_page_url( string $slug, string $fallback_path ): string {
	$page = get_page_by_path( $slug, OBJECT, 'page' );
	if ( $page instanceof WP_Post ) {
		return (string) get_permalink( $page );
	}
	return home_url( $fallback_path );
}

/**
 * Shop catalog URL (Woo or fallback).
 */
function lisay_shop_url(): string {
	if ( function_exists( 'wc_get_page_permalink' ) ) {
		$url = wc_get_page_permalink( 'shop' );
		if ( is_string( $url ) && $url !== '' ) {
			return $url;
		}
	}
	return home_url( '/shop/' );
}

/**
 * Blog archive URL.
 */
function lisay_blog_url(): string {
	$posts_page = (int) get_option( 'page_for_posts' );
	if ( $posts_page > 0 ) {
		return (string) get_permalink( $posts_page );
	}
	return home_url( '/blog/' );
}

/**
 * Post date in site locale (e.g. 10 ноября 2026).
 */
function lisay_format_post_date( ?WP_Post $post = null ): string {
	$post = $post ?? get_post();
	if ( ! $post instanceof WP_Post ) {
		return '';
	}
	$timestamp = get_post_timestamp( $post );
	if ( $timestamp === false ) {
		return '';
	}
	return wp_date( 'j F Y', $timestamp );
}

/**
 * First category on a post.
 */
function lisay_post_primary_category( ?WP_Post $post = null ): ?WP_Term {
	$post = $post ?? get_post();
	if ( ! $post instanceof WP_Post ) {
		return null;
	}
	$categories = get_the_category( $post->ID );
	if ( ! is_array( $categories ) || $categories === array() ) {
		return null;
	}
	$term = $categories[0];
	return $term instanceof WP_Term ? $term : null;
}

/**
 * Related posts in the same categories.
 *
 * @return list<WP_Post>
 */
function lisay_related_posts( int $post_id, int $limit = 3 ): array {
	$category_ids = wp_get_post_categories( $post_id );
	if ( $category_ids === array() ) {
		return array();
	}

	$query = new WP_Query(
		array(
			'post_type'           => 'post',
			'posts_per_page'      => $limit,
			'post__not_in'        => array( $post_id ),
			'category__in'        => $category_ids,
			'ignore_sticky_posts' => true,
			'no_found_rows'       => true,
		)
	);

	$posts = $query->posts;
	return is_array( $posts ) ? $posts : array();
}

/**
 * Primary nav fallback aligned with Next IA.
 */
function lisay_primary_menu_fallback(): void {
	$items = array(
		array( lisay_shop_url(), __( 'Оракул', 'lisay-margarita' ) ),
		array( lisay_blog_url(), __( 'Блог', 'lisay-margarita' ) ),
		array( lisay_page_url( 'delivery', '/delivery/' ), __( 'Доставка и оплата', 'lisay-margarita' ) ),
		array( lisay_page_url( 'contacts', '/contacts/' ), __( 'Контакты', 'lisay-margarita' ) ),
	);

	echo '<ul class="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-1">';
	foreach ( $items as $item ) {
		printf(
			'<li><a class="type-nav block px-3 py-2 text-[color:var(--ink-soft)] transition hover:text-[color:var(--ink)]" href="%s">%s</a></li>',
			esc_url( $item[0] ),
			esc_html( $item[1] )
		);
	}
	echo '</ul>';
}

add_filter(
	'nav_menu_link_attributes',
	static function ( array $atts ): array {
		$existing = $atts['class'] ?? '';
		$atts['class'] = trim( $existing . ' type-nav block px-3 py-2 text-[color:var(--ink-soft)] transition hover:text-[color:var(--ink)]' );
		return $atts;
	},
	10,
	1
);