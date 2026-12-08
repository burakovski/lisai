<?php
/**
 * Static pages (legal, delivery, contacts).
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<main class="mx-auto max-w-[800px] px-5 pb-20 pt-10 md:px-10 md:py-16">
	<h1 class="type-title text-[clamp(2rem,4vw,3rem)] text-[color:var(--ink)]"><?php the_title(); ?></h1>
	<div class="lisay-prose mt-10 text-[color:var(--ink-soft)]">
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