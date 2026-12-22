<?php
/**
 * Blog posts from posts-seed.json + reading settings (idempotent).
 *
 * @package Lisay_Margarita
 */

if ( ! defined( 'ABSPATH' ) ) {
	echo "Run inside WordPress (wp eval-file).\n";
	exit( 1 );
}

$json_path = '/var/www/html/lisay-scripts/posts-seed.json';
if ( ! is_readable( $json_path ) ) {
	echo "Missing posts seed: {$json_path}\n";
	exit( 1 );
}

/** @var array{items: list<array{slug: string, title: string, excerpt: string, date: string, body: list<string>}>} $data */
$data = json_decode( (string) file_get_contents( $json_path ), true, 512, JSON_THROW_ON_ERROR );

$ensure_page = static function ( string $slug, string $title, string $content = '' ): int {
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
		return (int) $existing->ID;
	}
	$inserted = wp_insert_post(
		array(
			'post_type'    => 'page',
			'post_status'  => 'publish',
			'post_name'    => $slug,
			'post_title'   => $title,
			'post_content' => $content,
		),
		true
	);
	return is_wp_error( $inserted ) ? 0 : (int) $inserted;
};

$home_id = $ensure_page( 'home', 'Главная', '' );
$blog_id = $ensure_page( 'blog', 'Блог', '' );

if ( $home_id > 0 && $blog_id > 0 ) {
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $home_id );
	update_option( 'page_for_posts', $blog_id );
}

$category_name = 'Заметки';
$category      = get_category_by_slug( 'zametki' );
if ( ! $category instanceof WP_Term ) {
	$created = wp_insert_category(
		array(
			'cat_name'          => $category_name,
			'category_nicename' => 'zametki',
		)
	);
	$category_id = is_wp_error( $created ) ? 0 : (int) $created;
} else {
	$category_id = (int) $category->term_id;
}

$paragraphs_to_content = static function ( array $paragraphs ): string {
	$blocks = array();
	foreach ( $paragraphs as $paragraph ) {
		$blocks[] = sprintf(
			'<!-- wp:paragraph --><p>%s</p><!-- /wp:paragraph -->',
			esc_html( (string) $paragraph )
		);
	}
	return implode( "\n\n", $blocks );
};

$created_posts = 0;
$updated_posts = 0;

foreach ( $data['items'] as $item ) {
	$content   = $paragraphs_to_content( $item['body'] );
	$existing_posts = get_posts(
		array(
			'name'        => $item['slug'],
			'post_type'   => 'post',
			'post_status' => 'any',
			'numberposts' => 1,
		)
	);
	$existing  = $existing_posts[0] ?? null;
	$post_data = array(
		'post_name'      => $item['slug'],
		'post_title'     => $item['title'],
		'post_excerpt'   => $item['excerpt'],
		'post_content'   => $content,
		'post_status'    => 'publish',
		'post_type'      => 'post',
		'post_date'      => $item['date'],
		'post_date_gmt'  => get_gmt_from_date( $item['date'] ),
		'comment_status' => 'closed',
	);

	if ( $existing instanceof WP_Post ) {
		$post_data['ID'] = $existing->ID;
		wp_update_post( $post_data );
		++$updated_posts;
		$post_id = (int) $existing->ID;
	} else {
		$inserted = wp_insert_post( $post_data, true );
		if ( is_wp_error( $inserted ) ) {
			continue;
		}
		$post_id = (int) $inserted;
		++$created_posts;
	}

	if ( $category_id > 0 ) {
		wp_set_post_categories( $post_id, array( $category_id ) );
	}
}

echo sprintf(
	"Blog: home=%d blog=%d | posts created=%d updated=%d\n",
	$home_id,
	$blog_id,
	$created_posts,
	$updated_posts
);