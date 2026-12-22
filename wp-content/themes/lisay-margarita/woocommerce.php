<?php
/**
 * WooCommerce wrapper.
 *
 * @package Lisay_Margarita
 */

get_header();

$main_class = 'mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14';
if ( function_exists( 'is_cart' ) && is_cart() && WC()->cart && WC()->cart->is_empty() ) {
	$main_class = 'lisay-woo-main lisay-woo-main--cart-empty px-0 pt-0';
} elseif ( function_exists( 'is_checkout' ) && is_checkout() && is_wc_endpoint_url( 'order-received' ) ) {
	$main_class = 'lisay-woo-main lisay-woo-main--thankyou px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14';
}
?>
<main class="<?php echo esc_attr( $main_class ); ?>">
	<?php woocommerce_content(); ?>
</main>
<?php
get_footer();
