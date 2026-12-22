<?php
/**
 * WooCommerce catalog from catalog-seed.json (create + sync with Next).
 *
 * @package Lisay_Margarita
 */

if ( ! defined( 'ABSPATH' ) ) {
	echo "Run inside WordPress (wp eval-file).\n";
	exit( 1 );
}

if ( ! class_exists( 'WooCommerce' ) ) {
	echo "WooCommerce is not active.\n";
	exit( 1 );
}

require_once ABSPATH . 'wp-admin/includes/file.php';
require_once ABSPATH . 'wp-admin/includes/media.php';
require_once ABSPATH . 'wp-admin/includes/image.php';

$json_path = '/var/www/html/lisay-scripts/catalog-seed.json';
if ( ! is_readable( $json_path ) ) {
	echo "Missing catalog seed: {$json_path}\n";
	exit( 1 );
}

/** @var array{items: list<array<string, mixed>>} $data */
$data     = json_decode( (string) file_get_contents( $json_path ), true, 512, JSON_THROW_ON_ERROR );
$public   = '/var/www/html/lisay-public';
$imported = 0;
$updated  = 0;

/**
 * @return int Attachment ID or 0.
 */
function lisay_attachment_id_for_public_path( string $rel_path ): int {
	global $wpdb;
	$rel_path = ltrim( $rel_path, '/' );
	$found    = $wpdb->get_var(
		$wpdb->prepare(
			"SELECT post_id FROM {$wpdb->postmeta} WHERE meta_key = '_lisay_source_path' AND meta_value = %s LIMIT 1",
			$rel_path
		)
	);
	if ( $found ) {
		return (int) $found;
	}

	$file = '/var/www/html/lisay-public/' . $rel_path;
	if ( ! is_readable( $file ) ) {
		return 0;
	}

	$bits = wp_upload_bits( basename( $file ), null, (string) file_get_contents( $file ) );
	if ( ! empty( $bits['error'] ) ) {
		return 0;
	}

	$wp_filetype = wp_check_filetype( basename( $bits['file'] ), null );
	$attachment  = array(
		'post_mime_type' => $wp_filetype['type'] ?: 'image/avif',
		'post_title'     => sanitize_file_name( basename( $file ) ),
		'post_content'   => '',
		'post_status'    => 'inherit',
	);
	$attachment_id = wp_insert_attachment( $attachment, $bits['file'], 0 );
	if ( is_wp_error( $attachment_id ) ) {
		return 0;
	}
	$meta = wp_generate_attachment_metadata( (int) $attachment_id, $bits['file'] );
	wp_update_attachment_metadata( (int) $attachment_id, $meta );
	update_post_meta( (int) $attachment_id, '_lisay_source_path', $rel_path );

	return (int) $attachment_id;
}

/**
 * @param list<string> $gallery_paths Relative paths under lisay-public.
 * @return list<int>
 */
function lisay_gallery_attachment_ids( array $gallery_paths ): array {
	$ids = array();
	foreach ( $gallery_paths as $rel ) {
		if ( ! is_string( $rel ) || $rel === '' ) {
			continue;
		}
		$aid = lisay_attachment_id_for_public_path( $rel );
		if ( $aid > 0 ) {
			$ids[] = $aid;
		}
	}
	return array_values( array_unique( $ids ) );
}

/**
 * @return WC_Product_Simple|null
 */
function lisay_product_by_slug( string $slug ): ?WC_Product_Simple {
	$posts = get_posts(
		array(
			'name'           => $slug,
			'post_type'      => 'product',
			'post_status'    => 'any',
			'posts_per_page' => 1,
			'fields'         => 'ids',
		)
	);
	if ( $posts === array() ) {
		return null;
	}
	$product = wc_get_product( (int) $posts[0] );
	return $product instanceof WC_Product_Simple ? $product : null;
}

/**
 * @param array<string, mixed> $item
 */
function lisay_sync_product_from_seed( array $item ): void {
	$slug = (string) $item['slug'];

	$product = lisay_product_by_slug( $slug );
	if ( ! $product instanceof WC_Product_Simple ) {
		$product = new WC_Product_Simple();
	}

	$product->set_name( (string) $item['title'] );
	$product->set_slug( $slug );
	$product->set_regular_price( (string) $item['price'] );
	$product->set_short_description( (string) $item['short'] );
	$product->set_description( (string) $item['description'] );
	$product->set_virtual( ! empty( $item['virtual'] ) );
	$product->set_downloadable( ! empty( $item['downloadable'] ) );
	$product->set_status( 'publish' );
	$product->set_catalog_visibility( 'visible' );

	if ( empty( $item['virtual'] ) && isset( $item['weightKg'] ) && (float) $item['weightKg'] > 0 ) {
		$product->set_weight( (string) $item['weightKg'] );
	} else {
		$product->set_weight( '' );
	}

	$product_id = $product->save();

	if ( isset( $item['listTitle'] ) && is_string( $item['listTitle'] ) && $item['listTitle'] !== '' ) {
		update_post_meta( $product_id, '_lisay_list_title', $item['listTitle'] );
	} else {
		delete_post_meta( $product_id, '_lisay_list_title' );
	}

	if ( ! empty( $item['specs'] ) && is_array( $item['specs'] ) ) {
		update_post_meta(
			$product_id,
			'_lisay_specs',
			wp_json_encode( $item['specs'], JSON_UNESCAPED_UNICODE )
		);
	}

	if ( ! empty( $item['category'] ) && is_string( $item['category'] ) ) {
		$labels = array(
			'oracle'   => 'Оракул',
			'session'  => 'Сессии',
			'practice' => 'Практики',
			'gift'     => 'Подарки',
			'goods'    => 'Товары',
		);
		$cat_key = $item['category'];
		if ( isset( $labels[ $cat_key ] ) ) {
			$term = wp_insert_term(
				$labels[ $cat_key ],
				'product_cat',
				array( 'slug' => $cat_key )
			);
			$term_id = is_array( $term ) && isset( $term['term_id'] )
				? (int) $term['term_id']
				: ( is_wp_error( $term ) && $term->get_error_code() === 'term_exists'
					? (int) $term->get_error_data()
					: 0 );
			if ( $term_id > 0 ) {
				wp_set_object_terms( $product_id, array( $term_id ), 'product_cat', false );
			}
		}
	}

	$gallery = array();
	if ( ! empty( $item['gallery'] ) && is_array( $item['gallery'] ) ) {
		$gallery = $item['gallery'];
	} elseif ( ! empty( $item['image'] ) && is_string( $item['image'] ) ) {
		$gallery = array( $item['image'] );
	}

	$attachment_ids = lisay_gallery_attachment_ids( $gallery );
	if ( $attachment_ids !== array() ) {
		set_post_thumbnail( $product_id, $attachment_ids[0] );
		$product->set_gallery_image_ids( array_slice( $attachment_ids, 1 ) );
		$product->save();
	} elseif ( ! empty( $item['image'] ) && is_string( $item['image'] ) ) {
		update_post_meta( $product_id, '_lisay_public_image', $item['image'] );
	}
}

foreach ( $data['items'] as $item ) {
	$slug = (string) $item['slug'];
	$had  = lisay_product_by_slug( $slug ) instanceof WC_Product_Simple;
	lisay_sync_product_from_seed( $item );
	if ( $had ) {
		++$updated;
	} else {
		++$imported;
	}
}

echo "Catalog seed: imported {$imported}, updated {$updated}.\n";