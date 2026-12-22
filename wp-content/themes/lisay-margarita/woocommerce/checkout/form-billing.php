<?php
/**
 * Billing / recipient + address fields.
 *
 * @package Lisay_Margarita
 * @version 3.6.0
 */

defined( 'ABSPATH' ) || exit;

$fields      = $checkout->get_checkout_fields( 'billing' );
$needs_ship  = WC()->cart && WC()->cart->needs_shipping();

$recipient_keys = array( 'billing_first_name', 'billing_last_name', 'billing_phone', 'billing_email' );
$address_keys   = array( 'billing_country', 'billing_city', 'billing_postcode', 'billing_state', 'billing_address_1', 'billing_address_2' );
?>
<div class="woocommerce-billing-fields">
	<?php do_action( 'woocommerce_before_checkout_billing_form', $checkout ); ?>

	<section>
		<h2 class="type-title text-[clamp(1.5rem,3vw,2rem)] text-[color:var(--ink)]"><?php esc_html_e( 'Получатель', 'lisay-margarita' ); ?></h2>
		<div class="woocommerce-billing-fields__field-wrapper mt-6 grid gap-5 sm:grid-cols-2">
			<?php
			foreach ( $recipient_keys as $key ) {
				if ( ! isset( $fields[ $key ] ) ) {
					continue;
				}
				woocommerce_form_field( $key, $fields[ $key ], $checkout->get_value( $key ) );
			}
			?>
		</div>
	</section>

	<?php if ( $needs_ship ) : ?>
		<section class="mt-12 md:mt-14">
			<h2 class="type-title text-[clamp(1.5rem,3vw,2rem)] text-[color:var(--ink)]"><?php esc_html_e( 'Адрес для отправления', 'lisay-margarita' ); ?></h2>
			<div class="woocommerce-billing-fields__field-wrapper mt-6 grid gap-5 sm:grid-cols-2">
				<?php
				foreach ( $address_keys as $key ) {
					if ( ! isset( $fields[ $key ] ) ) {
						continue;
					}
					$row_class = 'form-row lisay-field-row';
					if ( in_array( $key, array( 'billing_country', 'billing_city' ), true ) ) {
						$row_class .= ' sm:col-span-2';
					}
					if ( $key === 'billing_address_1' ) {
						$fields[ $key ]['class'] = array( 'form-row', 'lisay-field-row', 'sm:col-span-1' );
					}
					if ( $key === 'billing_address_2' ) {
						$fields[ $key ]['class'] = array( 'form-row', 'lisay-field-row' );
					}
					$fields[ $key ]['class'] = array_filter(
						array_merge(
							$fields[ $key ]['class'] ?? array(),
							explode( ' ', $row_class )
						)
					);
					woocommerce_form_field( $key, $fields[ $key ], $checkout->get_value( $key ) );
				}
				?>
			</div>
			<?php
			$order_fields = $checkout->get_checkout_fields( 'order' );
			if ( isset( $order_fields['order_comments'] ) ) :
				?>
				<div class="mt-5 sm:col-span-2">
					<?php
					woocommerce_form_field(
						'order_comments',
						$order_fields['order_comments'],
						$checkout->get_value( 'order_comments' )
					);
					?>
				</div>
			<?php endif; ?>
		</section>
	<?php endif; ?>

	<?php do_action( 'woocommerce_after_checkout_billing_form', $checkout ); ?>
</div>