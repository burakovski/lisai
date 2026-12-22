<?php
/**
 * Info / legal pages from pages-seed.json (parity with Next / Vercel).
 *
 * @package Lisay_Margarita
 */

if ( ! defined( 'ABSPATH' ) ) {
	echo "Run inside WordPress (wp eval-file).\n";
	exit( 1 );
}

$json_path = '/var/www/html/lisay-scripts/pages-seed.json';
if ( ! is_readable( $json_path ) ) {
	echo "Missing pages seed: {$json_path}\n";
	exit( 1 );
}

/** @var array{pages: list<array{slug: string, title: string, content: string}>} $data */
$data = json_decode( (string) file_get_contents( $json_path ), true, 512, JSON_THROW_ON_ERROR );

$created = 0;
$updated = 0;

foreach ( $data['pages'] as $page ) {
	$slug    = (string) $page['slug'];
	$title   = (string) $page['title'];
	$content = (string) $page['content'];

	$existing = get_page_by_path( $slug, OBJECT, 'page' );
	if ( $existing instanceof WP_Post ) {
		wp_update_post(
			array(
				'ID'           => $existing->ID,
				'post_title'   => $title,
				'post_content' => $content,
				'post_status'  => 'publish',
			)
		);
		++$updated;
		continue;
	}

	wp_insert_post(
		array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_name'    => $slug,
			'post_title'   => $title,
			'post_content' => $content,
		)
	);
	++$created;
}

// Contacts: layout lives in page-contacts.php; keep page published with empty body.
$contacts = get_page_by_path( 'contacts', OBJECT, 'page' );
if ( ! $contacts instanceof WP_Post ) {
	wp_insert_post(
		array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_name'    => 'contacts',
			'post_title'   => 'Контакты',
			'post_content' => '',
		)
	);
	++$created;
}

echo "Pages seed: created {$created}, updated {$updated}.\n";