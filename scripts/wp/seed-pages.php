<?php
/**
 * Legal / info pages for B0 (idempotent).
 *
 * @package Lisay_Margarita
 */

if ( ! defined( 'ABSPATH' ) ) {
	echo "Run inside WordPress (wp eval-file).\n";
	exit( 1 );
}

$email = 'hello@marharytalisai.org';
$stub  = static fn( string $title ): string => sprintf(
	'<p><strong>Черновик (этап B0).</strong> Полный текст см. макет на Next или отредактируйте страницу в админке: <em>%s</em>.</p><p>Вопросы: <a href="mailto:%s">%s</a></p>',
	esc_html( $title ),
	esc_attr( $email ),
	esc_html( $email )
);

/** @var list<array{slug: string, title: string, content?: string}> $pages */
$pages = array(
	array(
		'slug'  => 'delivery',
		'title' => 'Доставка и оплата',
		'content' => '<p>Отправка физических заказов — Белпочта (Беларусь и международные направления). Оплата на проде — WebPay. Эта страница будет дополнена после переноса текста с макета.</p>',
	),
	array(
		'slug'  => 'contacts',
		'title' => 'Контакты',
		'content' => '<p>Контакт для заказов и вопросов по продуктам: <a href="mailto:' . esc_attr( $email ) . '">' . esc_html( $email ) . '</a>. Telegram и Instagram — в подвале сайта.</p>',
	),
	array(
		'slug'  => 'privacy',
		'title' => 'Политика в отношении обработки персональных данных',
	),
	array(
		'slug'  => 'offer',
		'title' => 'Публичная оферта',
	),
	array(
		'slug'  => 'cookies',
		'title' => 'Положение о cookie',
	),
	array(
		'slug'  => 'consent',
		'title' => 'Согласие на обработку персональных данных',
	),
	array(
		'slug'  => 'returns',
		'title' => 'Возврат и обмен',
	),
	array(
		'slug'  => 'prices',
		'title' => 'Цены',
		'content' => '<p>Актуальные цены — в <a href="' . esc_url( function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/shop/' ) ) . '">каталоге</a>.</p>',
	),
);

$created = 0;
$updated = 0;

foreach ( $pages as $page ) {
	$slug    = $page['slug'];
	$title   = $page['title'];
	$content = $page['content'] ?? $stub( $title );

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

echo "Pages seed: created {$created}, updated {$updated}.\n";