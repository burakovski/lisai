<?php
/**
 * Fallback index.
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<main class="lisay-wrap">
	<?php if ( have_posts() ) : ?>
		<?php while ( have_posts() ) : ?>
			<?php the_post(); ?>
			<article <?php post_class(); ?>>
				<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
				<?php the_excerpt(); ?>
			</article>
		<?php endwhile; ?>
	<?php else : ?>
		<p><?php esc_html_e( 'Записей пока нет.', 'lisay-margarita' ); ?></p>
	<?php endif; ?>
</main>
<?php
get_footer();
