<?php
/**
 * Post card for archives.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<article <?php post_class( 'border-b border-[color:var(--line)] pb-10' ); ?>>
	<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[color:var(--muted)]">
		<time datetime="<?php echo esc_attr( get_the_date( DATE_W3C ) ); ?>">
			<?php echo esc_html( lisay_format_post_date() ); ?>
		</time>
		<?php
		$category = lisay_post_primary_category();
		if ( $category instanceof WP_Term ) :
			?>
			<span aria-hidden="true">·</span>
			<a class="transition hover:text-[color:var(--accent)]" href="<?php echo esc_url( get_category_link( $category ) ); ?>">
				<?php echo esc_html( $category->name ); ?>
			</a>
		<?php endif; ?>
	</div>
	<h2 class="mt-2 type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
		<a class="transition hover:text-[color:var(--accent)]" href="<?php the_permalink(); ?>">
			<?php the_title(); ?>
		</a>
	</h2>
	<?php if ( has_post_thumbnail() ) : ?>
		<a class="mt-4 block overflow-hidden rounded-lg" href="<?php the_permalink(); ?>">
			<?php the_post_thumbnail( 'large', array( 'class' => 'h-auto w-full object-cover' ) ); ?>
		</a>
	<?php endif; ?>
	<div class="mt-3 text-[color:var(--ink-soft)]">
		<?php the_excerpt(); ?>
	</div>
	<a class="mt-4 inline-block text-sm text-[color:var(--accent)] underline-offset-4 hover:underline" href="<?php the_permalink(); ?>">
		<?php esc_html_e( 'Читать', 'lisay-margarita' ); ?>
	</a>
</article>