<?php
/**
 * Shop archive.
 *
 * @package Lisay_Margarita
 */

defined( 'ABSPATH' ) || exit;

get_header( 'shop' );

/**
 * Hook: woocommerce_before_main_content.
 */
do_action( 'woocommerce_before_main_content' );
?>
<main class="mx-auto flex min-h-[100svh] w-full max-w-[1680px] flex-col px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
	<?php if ( apply_filters( 'woocommerce_show_page_title', true ) ) : ?>
		<h1 class="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
			<?php woocommerce_page_title(); ?>
		</h1>
	<?php endif; ?>

	<?php if ( woocommerce_product_loop() ) : ?>

		<?php do_action( 'woocommerce_before_shop_loop' ); ?>

		<?php woocommerce_product_loop_start(); ?>

		<?php
		if ( wc_get_loop_prop( 'total' ) ) {
			while ( have_posts() ) {
				the_post();
				do_action( 'woocommerce_shop_loop' );
				wc_get_template_part( 'content', 'product' );
			}
		}
		?>

		<?php woocommerce_product_loop_end(); ?>

		<?php do_action( 'woocommerce_after_shop_loop' ); ?>

	<?php else : ?>
		<?php do_action( 'woocommerce_no_products_found' ); ?>
	<?php endif; ?>
</main>
<?php
do_action( 'woocommerce_after_main_content' );

get_footer( 'shop' );