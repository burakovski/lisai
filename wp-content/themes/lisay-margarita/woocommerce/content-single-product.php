<?php
/**
 * Single product layout (gallery left, summary right on md+).
 *
 * @package Lisay_Margarita
 */

defined( 'ABSPATH' ) || exit;

global $product;

if ( ! is_a( $product, WC_Product::class ) ) {
	return;
}
?>
<div id="product-<?php the_ID(); ?>" <?php wc_product_class( 'lisay-single-product', $product ); ?>>

	<div class="grid gap-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(17rem,0.36fr)_minmax(0,0.64fr)] lg:gap-14 xl:gap-20">
		<div class="woocommerce-product-gallery-wrapper min-w-0">
			<?php do_action( 'woocommerce_before_single_product_summary' ); ?>
		</div>

		<div class="summary entry-summary flex flex-col gap-6">
			<p class="text-sm text-[color:var(--muted)]">
				<a class="transition hover:text-[color:var(--accent)]" href="<?php echo esc_url( lisay_shop_url() ); ?>">
					<?php esc_html_e( '← Оракул', 'lisay-margarita' ); ?>
				</a>
			</p>

			<?php do_action( 'woocommerce_single_product_summary' ); ?>
		</div>
	</div>

	<div class="mt-16">
		<?php do_action( 'woocommerce_after_single_product_summary' ); ?>
	</div>
</div>

<?php do_action( 'woocommerce_after_single_product' ); ?>