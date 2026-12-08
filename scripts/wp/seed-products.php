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
$updated  = 0;

/** @var array<string, list<array{label: string, text: string}>> $specs_by_slug */
$specs_by_slug = array(
	'orakul-lyubvi'        => array(
		array(
			'label' => 'Колода карт',
			'text'  => 'В набор входит колода из 54 карт размером 120 × 80 мм. Карты изготовлены из плотной бумаги (350 г/м²) и покрыты глянцевой ламинацией для дополнительной защиты и приятной гладкой поверхности.',
		),
		array(
			'label' => 'Проводник по оракулу',
			'text'  => 'Печатное руководство, которое поможет познакомиться с колодой и разобраться, как с ней работать. Содержит 80 листов с чёрно-белой печатью. Размер: 130 × 200 мм (А5). Плотность бумаги: 80 г/м². Мягкая обложка с глянцевой ламинацией. Страницы собраны в прошитый книжный блок.',
		),
		array(
			'label' => 'Упаковка',
			'text'  => 'Комплект упакован в индивидуальную коробку.',
		),
	),
	'podarochnyy-sertifikat' => array(
		array(
			'label' => 'Колода карт',
			'text'  => 'В набор входит колода из 54 карт размером 120 × 80 мм. Карты изготовлены из плотной бумаги (350 г/м²) и покрыты глянцевой ламинацией для дополнительной защиты и приятной гладкой поверхности.',
		),
		array(
			'label' => 'Проводник по оракулу',
			'text'  => 'Печатное руководство, которое поможет познакомиться с колодой и разобраться, как с ней работать.',
		),
		array(
			'label' => 'Упаковка',
			'text'  => 'Комплект упакован в индивидуальную коробку.',
		),
	),
	'pechatnyy-sertifikat'   => array(
		array(
			'label' => 'Колода карт',
			'text'  => 'В набор входит колода из 54 карт размером 120 × 80 мм.',
		),
		array(
			'label' => 'Проводник по оракулу',
			'text'  => 'Печатное руководство по работе с колодой.',
		),
		array(
			'label' => 'Упаковка',
			'text'  => 'Комплект упакован в индивидуальную коробку.',
		),
	),
);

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
		$product_id = (int) $existing[0];
		if ( isset( $specs_by_slug[ $slug ] ) ) {
			update_post_meta( $product_id, '_lisay_specs', wp_json_encode( $specs_by_slug[ $slug ] ) );
			++$updated;
		}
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

	if ( isset( $specs_by_slug[ $slug ] ) ) {
		update_post_meta( $product_id, '_lisay_specs', wp_json_encode( $specs_by_slug[ $slug ] ) );
	}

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

echo "Catalog seed: imported {$imported}, skipped {$skipped}, specs updated {$updated}.\n";