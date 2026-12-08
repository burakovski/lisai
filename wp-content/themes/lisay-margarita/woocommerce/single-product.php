<?php
/**
 * Single product.
 *
 * @package Lisay_Margarita
 */

defined( 'ABSPATH' ) || exit;

get_header( 'shop' );

do_action( 'woocommerce_before_main_content' );
?>
<main class="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 sm:px-10 sm:pb-24 sm:pt-32 lg:px-14">
	<?php
	while ( have_posts() ) :
		the_post();
		wc_get_template_part( 'content', 'single-product' );
	endwhile;
	?>
</main>
<?php
do_action( 'woocommerce_after_main_content' );

get_footer( 'shop' );