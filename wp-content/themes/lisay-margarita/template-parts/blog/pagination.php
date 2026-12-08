<?php
/**
 * Numbered pagination for blog archives.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$links = paginate_links(
	array(
		'type'      => 'array',
		'mid_size'  => 1,
		'prev_text' => __( '← Назад', 'lisay-margarita' ),
		'next_text' => __( 'Вперёд →', 'lisay-margarita' ),
	)
);

if ( ! is_array( $links ) || $links === array() ) {
	return;
}
?>
<nav class="mt-14 flex flex-wrap items-center justify-center gap-2 text-sm" aria-label="<?php esc_attr_e( 'Навигация по страницам', 'lisay-margarita' ); ?>">
	<?php
	foreach ( $links as $link ) {
		$link = str_replace( 'page-numbers', 'page-numbers inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border border-[color:var(--line)] px-3 py-2 text-[color:var(--ink-soft)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--ink)]', $link );
		$link = str_replace( 'current', 'current border-[color:var(--accent)] bg-[color:var(--accent)] text-white', $link );
		echo wp_kses_post( $link );
	}
	?>
</nav>