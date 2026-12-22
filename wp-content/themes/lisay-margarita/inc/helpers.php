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
 * «Оракул» entry URL (primary product; shop grid hidden until more decks ship).
 */
function lisay_shop_url(): string {
	if ( function_exists( 'lisay_oracle_product_url' ) ) {
		return lisay_oracle_product_url();
	}
	return home_url( '/product/orakul-lyubvi/' );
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
/**
 * Public assets mounted at /lisay-public/ in Docker (repo `public/`).
 */
/**
 * @param array{intensity?: string, tone?: string, class?: string} $args
 */
function lisay_smoke( array $args = array() ): void {
	get_template_part( 'template-parts/components/smoke', null, $args );
}

/**
 * @param array<string, mixed> $args
 */
function lisay_animated_smoke( array $args = array() ): void {
	get_template_part( 'template-parts/components/animated-smoke', null, $args );
}

function lisay_public_url( string $path ): string {
	$path = ltrim( $path, '/' );
	return home_url( '/lisay-public/' . $path );
}

/**
 * Highlight love-word forms (parity with Next loveAccent).
 */
function lisay_love_accent( string $text ): string {
	$pattern = '/(ЛЮБОВЬ|ЛЮБВИ|Любовь|Любви|любовь|любви)/u';
	$chunks  = preg_split( $pattern, $text, -1, PREG_SPLIT_DELIM_CAPTURE );
	if ( ! is_array( $chunks ) ) {
		return esc_html( $text );
	}

	$out = '';
	foreach ( $chunks as $chunk ) {
		if ( $chunk === '' ) {
			continue;
		}
		if ( preg_match( $pattern, $chunk ) ) {
			$out .= '<span class="uppercase italic font-semibold tracking-[-0.02em] text-[color:var(--accent)]">' . esc_html( $chunk ) . '</span>';
		} else {
			$out .= esc_html( $chunk );
		}
	}
	return $out;
}

/**
 * @param array{tone?: string, class?: string} $args
 */
function lisay_section_eyebrow( string $label, array $args = array() ): void {
	$tone  = $args['tone'] ?? 'ink';
	$class = $args['class'] ?? '';

	$text_class = match ( $tone ) {
		'on-dark' => 'text-white/55',
		'muted'   => 'text-[color:var(--muted)]',
		default   => 'text-[color:var(--ink)]',
	};
	$line_class = match ( $tone ) {
		'on-dark' => 'bg-white/35',
		'muted'   => 'bg-[color:var(--line)]',
		default   => 'bg-[color:var(--ink)]',
	};

	printf(
		'<div class="lisay-eyebrow shrink-0 %s" style="width:min(var(--eyebrow-rule), calc(100vw - 2.5rem))"><p class="type-eyebrow %s">%s</p><div class="mt-3 h-px w-full %s" aria-hidden="true"></div></div>',
		esc_attr( $class ),
		esc_attr( $text_class ),
		esc_html( $label ),
		esc_attr( $line_class )
	);
}

/**
 * Price label like Next formatPrice (BYN).
 */
function lisay_format_price( float $price, string $currency = 'BYN' ): string {
	if ( $price <= 0 ) {
		return __( 'Цена уточняется', 'lisay-margarita' );
	}
	if ( $currency === 'BYN' ) {
		return number_format( $price, 0, ',', ' ' ) . ' BYN';
	}
	return wp_strip_all_tags( wc_price( $price, array( 'currency' => $currency ) ) );
}

/**
 * Card / cart line title.
 */
function lisay_product_list_title( $product ): string {
	if ( ! is_object( $product ) || ! method_exists( $product, 'get_id' ) ) {
		return '';
	}
	$list = get_post_meta( (int) $product->get_id(), '_lisay_list_title', true );
	if ( is_string( $list ) && $list !== '' ) {
		return $list;
	}
	return (string) $product->get_name();
}

/**
 * Primary card image URL (attachment or public fallback).
 */
function lisay_product_card_image_url( $product ): string {
	$urls = lisay_product_image_urls( $product );
	if ( $urls !== array() ) {
		return $urls[0];
	}
	if ( ! is_object( $product ) || ! method_exists( $product, 'get_id' ) ) {
		return '';
	}
	$rel = get_post_meta( (int) $product->get_id(), '_lisay_public_image', true );
	if ( is_string( $rel ) && $rel !== '' ) {
		return lisay_public_url( $rel );
	}
	return '';
}

/**
 * Product specs from `_lisay_specs` meta (JSON array of label/text).
 *
 * @return list<array{label: string, text: string}>
 */
function lisay_product_specs( $product ): array {
	if ( ! is_object( $product ) || ! method_exists( $product, 'get_id' ) ) {
		return array();
	}
	$raw = get_post_meta( (int) $product->get_id(), '_lisay_specs', true );
	if ( ! is_string( $raw ) || $raw === '' ) {
		return array();
	}
	$decoded = json_decode( $raw, true );
	if ( ! is_array( $decoded ) && str_starts_with( $raw, '"' ) ) {
		$decoded = json_decode( json_decode( $raw, true ), true );
	}
	if ( ! is_array( $decoded ) ) {
		return array();
	}
	$specs = array();
	foreach ( $decoded as $row ) {
		if ( ! is_array( $row ) || ! isset( $row['label'], $row['text'] ) ) {
			continue;
		}
		$specs[] = array(
			'label' => (string) $row['label'],
			'text'  => (string) $row['text'],
		);
	}
	return $specs;
}

/**
 * Product image URLs (featured + gallery).
 *
 * @return list<string>
 */
function lisay_product_image_urls( $product ): array {
	if ( ! is_object( $product ) || ! method_exists( $product, 'get_image_id' ) ) {
		return array();
	}
	$urls  = array();
	$thumb = (int) $product->get_image_id();
	if ( $thumb > 0 ) {
		$url = wp_get_attachment_image_url( $thumb, 'large' );
		if ( is_string( $url ) && $url !== '' ) {
			$urls[] = $url;
		}
	}
	foreach ( $product->get_gallery_image_ids() as $image_id ) {
		$url = wp_get_attachment_image_url( (int) $image_id, 'large' );
		if ( is_string( $url ) && $url !== '' ) {
			$urls[] = $url;
		}
	}
	return $urls;
}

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
		$atts['class'] = trim( $existing . ' lisay-nav-link type-nav relative block px-3 py-2 text-[color:var(--ink-soft)] transition-opacity hover:opacity-80' );
		return $atts;
	},
	10,
	1
);

add_filter(
	'nav_menu_css_class',
	static function ( array $classes, $item, $args, $depth ): array {
		unset( $item, $args, $depth );
		if ( in_array( 'current-menu-item', $classes, true ) || in_array( 'current-menu-ancestor', $classes, true ) ) {
			$classes[] = 'is-active';
		}
		return $classes;
	},
	10,
	4
);