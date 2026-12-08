<?php
/**
 * Category, tag, author, date archives.
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<main class="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
	<?php get_template_part( 'template-parts/blog/archive', 'intro' ); ?>

	<?php if ( have_posts() ) : ?>
		<div class="space-y-10">
			<?php
			while ( have_posts() ) :
				the_post();
				get_template_part( 'template-parts/content', 'post-preview' );
			endwhile;
			?>
		</div>
		<?php get_template_part( 'template-parts/blog/pagination' ); ?>
	<?php else : ?>
		<p class="text-[color:var(--ink-soft)]"><?php esc_html_e( 'Записей в этой рубрике пока нет.', 'lisay-margarita' ); ?></p>
	<?php endif; ?>
</main>
<?php
get_footer();