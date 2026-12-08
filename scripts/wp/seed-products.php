<?php
/**
 * Idempotent WooCommerce catalog seed (B0). Run via wp eval-file.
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

$json_path = '/var/www/html/lisay-scripts/catalog-seed.json';
if ( ! is_readable( $json_path ) ) {
	echo "Missing catalog seed: {$json_path}\n";
	exit( 1 );
}

/** @var array{items: list<array<string, mixed>>} $data */
$data     = json_decode( (string) file_get_contents( $json_path ), true, 512, JSON_THROW_ON_ERROR );
$public   = '/var/www/html/lisay-public';
$imported = 0;
$skipped  = 0;

foreach ( $data['items'] as $item ) {
	$slug = (string) $item['slug'];
	$existing = wc_get_products(
		array(
			'limit'  => 1,
			'status' => array( 'publish', 'draft', 'private' ),
			'slug'   => $slug,
			'return' => 'ids',
		)
	);

	if ( $existing ) {
		++$skipped;
		continue;
	}

	$product = new WC_Product_Simple();
	$product->set_name( (string) $item['title'] );
	$product->set_slug( $slug );
	$product->set_regular_price( (string) $item['price'] );
	$product->set_short_description( (string) $item['short'] );
	$product->set_description( (string) $item['description'] );
	$product->set_virtual( ! empty( $item['virtual'] ) );
	$product->set_status( 'publish' );
	$product->set_catalog_visibility( 'visible' );

	if ( empty( $item['virtual'] ) && isset( $item['weightKg'] ) && (float) $item['weightKg'] > 0 ) {
		$product->set_weight( (string) $item['weightKg'] );
	}

	$product_id = $product->save();

	$image_rel = $item['image'] ?? null;
	if ( is_string( $image_rel ) && $image_rel !== '' ) {
		$file = $public . '/' . ltrim( $image_rel, '/' );
		if ( is_readable( $file ) ) {
			require_once ABSPATH . 'wp-admin/includes/file.php';
			require_once ABSPATH . 'wp-admin/includes/media.php';
			require_once ABSPATH . 'wp-admin/includes/image.php';

			$bits = wp_upload_bits( basename( $file ), null, (string) file_get_contents( $file ) );
			if ( empty( $bits['error'] ) ) {
				$wp_filetype = wp_check_filetype( basename( $bits['file'] ), null );
				$attachment  = array(
					'post_mime_type' => $wp_filetype['type'] ?: 'image/avif',
					'post_title'     => sanitize_file_name( basename( $file ) ),
					'post_content'   => '',
					'post_status'    => 'inherit',
				);
				$attachment_id = wp_insert_attachment( $attachment, $bits['file'], $product_id );
				if ( ! is_wp_error( $attachment_id ) ) {
					$meta = wp_generate_attachment_metadata( (int) $attachment_id, $bits['file'] );
					wp_update_attachment_metadata( (int) $attachment_id, $meta );
					set_post_thumbnail( $product_id, (int) $attachment_id );
				}
			}
		}
	}

	++$imported;
}

echo "Catalog seed: imported {$imported}, skipped {$skipped} (already exist).\n";