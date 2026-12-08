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
<main class="lisay-shop-single">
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