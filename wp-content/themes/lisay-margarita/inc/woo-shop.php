<?php
/**
 * Shop catalog parity with Next /catalog (oracle products only).
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Primary oracle product while the shop grid is hidden.
 */
function lisay_primary_oracle_slug(): string {
	return 'orakul-lyubvi';
}

/**
 * URL for «Оракул» nav and /shop redirect (single product).
 */
function lisay_oracle_product_url(): string {
	static $cache = null;
	if ( is_string( $cache ) && $cache !== '' ) {
		return $cache;
	}
	$slug  = lisay_primary_oracle_slug();
	$posts = get_posts(
		array(
			'name'           => $slug,
			'post_type'      => 'product',
			'post_status'    => 'publish',
			'posts_per_page' => 1,
		)
	);
	if ( $posts !== array() && $posts[0] instanceof WP_Post ) {
		$cache = (string) get_permalink( $posts[0] );
		return $cache;
	}
	$cache = home_url( '/product/' . $slug . '/' );
	return $cache;
}

add_action(
	'template_redirect',
	static function (): void {
		if ( ! function_exists( 'is_shop' ) || ! is_shop() ) {
			return;
		}
		if ( is_search() ) {
			return;
		}
		wp_safe_redirect( lisay_oracle_product_url(), 302 );
		exit;
	}
);

/**
 * Slugs shown on /shop/ (Next /catalog).
 *
 * @return list<string>
 */
function lisay_catalog_slugs(): array {
	return array(
		'orakul-lyubvi',
		'podarochnyy-sertifikat',
		'pechatnyy-sertifikat',
	);
}

/**
 * Product IDs in catalog display order.
 *
 * @return list<int>
 */
function lisay_catalog_product_ids(): array {
	static $cache = null;
	if ( is_array( $cache ) ) {
		return $cache;
	}
	$cache = array();
	foreach ( lisay_catalog_slugs() as $slug ) {
		$posts = get_posts(
			array(
				'name'           => $slug,
				'post_type'      => 'product',
				'post_status'    => 'publish',
				'posts_per_page' => 1,
				'fields'         => 'ids',
			)
		);
		if ( $posts !== array() ) {
			$cache[] = (int) $posts[0];
		}
	}
	return $cache;
}

add_filter(
	'woocommerce_page_title',
	static function ( string $title ): string {
		if ( function_exists( 'is_shop' ) && is_shop() ) {
			return __( 'Оракул', 'lisay-margarita' );
		}
		return $title;
	}
);

add_action(
	'woocommerce_product_query',
	static function ( $q ): void {
		if ( ! function_exists( 'is_shop' ) || ! is_shop() ) {
			return;
		}
		$ids = lisay_catalog_product_ids();
		if ( $ids === array() ) {
			return;
		}
		$q->set( 'post__in', $ids );
		$q->set( 'orderby', 'post__in' );
	}
);

/**
 * Render catalog product cards (oracle upsell block).
 */
function lisay_render_catalog_cards(): void {
	$ids = lisay_catalog_product_ids();
	if ( $ids === array() ) {
		return;
	}
	echo '<ul class="products mt-10 grid list-none gap-10 p-0 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">';
	foreach ( $ids as $product_id ) {
		$product = wc_get_product( $product_id );
		if ( ! $product instanceof WC_Product ) {
			continue;
		}
		$GLOBALS['product'] = $product;
		wc_get_template( 'content-product.php' );
	}
	echo '</ul>';
	wp_reset_postdata();
}