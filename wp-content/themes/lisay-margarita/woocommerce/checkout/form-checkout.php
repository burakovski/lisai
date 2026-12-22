<?php
/**
 * Checkout — Next /checkout layout.
 *
 * @package Lisay_Margarita
 * @version 9.4.0
 */

defined( 'ABSPATH' ) || exit;

do_action( 'woocommerce_before_checkout_form', $checkout );

if ( ! $checkout->is_registration_enabled() && $checkout->is_registration_required() && ! is_user_logged_in() ) {
	echo esc_html( apply_filters( 'woocommerce_checkout_must_be_logged_in_message', __( 'You must be logged in to checkout.', 'woocommerce' ) ) );
	return;
}
?>

<h1 class="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
	<?php esc_html_e( 'Оформление', 'lisay-margarita' ); ?>
</h1>

<form name="checkout" method="post" class="checkout woocommerce-checkout lisay-checkout mt-12 flex flex-wrap items-start gap-10 md:mt-16 lg:gap-14 xl:gap-20" action="<?php echo esc_url( wc_get_checkout_url() ); ?>" enctype="multipart/form-data" aria-label="<?php echo esc_attr__( 'Оформление заказа', 'lisay-margarita' ); ?>">

	<div class="flex min-w-0 flex-[1_1_28rem] flex-col gap-12 md:gap-14">
		<?php if ( $checkout->get_checkout_fields() ) : ?>
			<?php do_action( 'woocommerce_checkout_before_customer_details' ); ?>
			<div id="customer_details" class="col2-set lisay-checkout-customer">
				<?php do_action( 'woocommerce_checkout_billing' ); ?>
			</div>
			<?php
			$needs_ship   = WC()->cart && WC()->cart->needs_shipping();
			$order_fields = $checkout->get_checkout_fields( 'order' );
			if ( ! $needs_ship && isset( $order_fields['order_comments'] ) ) :
				?>
				<section class="lisay-checkout-comment">
					<h2 class="type-title text-[clamp(1.5rem,3vw,2rem)] text-[color:var(--ink)]"><?php esc_html_e( 'Комментарий к заказу', 'lisay-margarita' ); ?></h2>
					<div class="mt-6">
						<?php
						woocommerce_form_field(
							'order_comments',
							$order_fields['order_comments'],
							$checkout->get_value( 'order_comments' )
						);
						?>
					</div>
				</section>
			<?php endif; ?>
			<?php do_action( 'woocommerce_checkout_after_customer_details' ); ?>
		<?php endif; ?>
	</div>

	<aside class="lisay-checkout-aside w-full basis-[22rem] shrink grow-0 border border-[color:var(--line)] bg-[color:var(--paper)] p-7 md:p-8 lg:sticky lg:top-28 xl:basis-[400px]">
		<?php do_action( 'woocommerce_checkout_before_order_review_heading' ); ?>
		<h2 class="type-title text-[clamp(1.5rem,3vw,2rem)] text-[color:var(--ink)]" id="order_review_heading"><?php esc_html_e( 'Ваш заказ', 'lisay-margarita' ); ?></h2>
		<?php do_action( 'woocommerce_checkout_before_order_review' ); ?>
		<div id="order_review" class="woocommerce-checkout-review-order">
			<?php do_action( 'woocommerce_checkout_order_review' ); ?>
		</div>
		<?php do_action( 'woocommerce_checkout_after_order_review' ); ?>
	</aside>

</form>

<?php do_action( 'woocommerce_after_checkout_form', $checkout ); ?>