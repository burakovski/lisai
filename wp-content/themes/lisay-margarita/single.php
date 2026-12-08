<?php
/**
 * Single blog post.
 *
 * @package Lisay_Margarita
 */

get_header();

while ( have_posts() ) :
	the_post();
	?>
<main class="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
	<a class="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--accent)]" href="<?php echo esc_url( lisay_blog_url() ); ?>">
		<?php esc_html_e( '← Блог', 'lisay-margarita' ); ?>
	</a>

	<article <?php post_class( 'mt-6' ); ?>>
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

		<h1 class="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] leading-tight text-[color:var(--ink)]">
			<?php the_title(); ?>
		</h1>

		<?php if ( has_post_thumbnail() ) : ?>
			<div class="mt-8 overflow-hidden rounded-lg">
				<?php the_post_thumbnail( 'large', array( 'class' => 'h-auto w-full object-cover' ) ); ?>
			</div>
		<?php endif; ?>

		<div class="lisay-prose mt-10">
			<?php the_content(); ?>
		</div>
	</article>

	<?php
	$related = lisay_related_posts( (int) get_the_ID(), 3 );
	if ( $related !== array() ) :
		?>
		<section class="mt-16 border-t border-[color:var(--line)] pt-12" aria-labelledby="related-posts-heading">
			<h2 id="related-posts-heading" class="type-eyebrow text-[color:var(--muted)]">
				<?php esc_html_e( 'Похожие записи', 'lisay-margarita' ); ?>
			</h2>
			<ul class="mt-6 space-y-6">
				<?php
				foreach ( $related as $related_post ) :
					if ( ! $related_post instanceof WP_Post ) {
						continue;
					}
					?>
					<li>
						<a class="type-title block text-[clamp(1.25rem,2.5vw,1.5rem)] text-[color:var(--ink)] transition hover:text-[color:var(--accent)]" href="<?php echo esc_url( get_permalink( $related_post ) ); ?>">
							<?php echo esc_html( get_the_title( $related_post ) ); ?>
						</a>
						<p class="mt-1 text-sm text-[color:var(--muted)]">
							<?php echo esc_html( lisay_format_post_date( $related_post ) ); ?>
						</p>
					</li>
				<?php endforeach; ?>
			</ul>
		</section>
	<?php endif; ?>
</main>
	<?php
endwhile;

get_footer();