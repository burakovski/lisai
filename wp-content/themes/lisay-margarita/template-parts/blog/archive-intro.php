<?php
/**
 * Blog / archive intro block.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$archive_title = __( 'Блог', 'lisay-margarita' );
$archive_lead  = __( 'Короткие тексты о настоящести, любви без ума и том, как проходит работа.', 'lisay-margarita' );
$eyebrow       = __( 'Новости', 'lisay-margarita' );

if ( is_category() || is_tag() || is_tax() ) {
	$term = get_queried_object();
	if ( $term instanceof WP_Term ) {
		$archive_title = $term->name;
		$archive_lead  = $term->description !== '' ? $term->description : $archive_lead;
		$eyebrow       = __( 'Рубрика', 'lisay-margarita' );
	}
} elseif ( is_home() && ! is_front_page() ) {
	$posts_page_id = (int) get_option( 'page_for_posts' );
	if ( $posts_page_id > 0 ) {
		$page_title = get_the_title( $posts_page_id );
		if ( is_string( $page_title ) && $page_title !== '' ) {
			$archive_title = $page_title;
		}
	}
} elseif ( is_author() ) {
	$author = get_queried_object();
	if ( $author instanceof WP_User ) {
		$archive_title = $author->display_name;
	}
	$eyebrow = __( 'Автор', 'lisay-margarita' );
} elseif ( is_date() ) {
	$eyebrow = __( 'Архив', 'lisay-margarita' );
	if ( is_year() ) {
		$archive_title = (string) get_query_var( 'year' );
	} elseif ( is_month() ) {
		$year  = (string) get_query_var( 'year' );
		$month = (string) get_query_var( 'monthnum' );
		$archive_title = wp_date( 'F Y', strtotime( $year . '-' . $month . '-01' ) );
	} elseif ( is_day() ) {
		$year  = (string) get_query_var( 'year' );
		$month = (string) get_query_var( 'monthnum' );
		$day   = (string) get_query_var( 'day' );
		$archive_title = wp_date( 'j F Y', strtotime( $year . '-' . $month . '-' . $day ) );
	}
}
?>
<header class="mb-12">
	<p class="type-eyebrow text-[color:var(--muted)]"><?php echo esc_html( $eyebrow ); ?></p>
	<h1 class="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
		<?php echo esc_html( wp_strip_all_tags( $archive_title ) ); ?>
	</h1>
	<?php if ( $archive_lead !== '' ) : ?>
		<p class="mt-4 max-w-2xl text-[color:var(--ink-soft)]"><?php echo esc_html( $archive_lead ); ?></p>
	<?php endif; ?>
</header>