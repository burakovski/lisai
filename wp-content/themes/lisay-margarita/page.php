<?php
/**
 * Static pages (legal, delivery, contacts).
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<main class="lisay-wrap lisay-page">
	<h1><?php the_title(); ?></h1>
	<div class="legal-prose">
		<?php
		while ( have_posts() ) :
			the_post();
			the_content();
		endwhile;
		?>
	</div>
</main>
<?php
get_footer();