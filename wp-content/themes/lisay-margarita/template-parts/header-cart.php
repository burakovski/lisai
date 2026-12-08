<?php
/**
 * Header cart control (Next parity).
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$cart_count = 0;
$cart_url   = function_exists( 'wc_get_cart_url' ) ? (string) wc_get_cart_url() : lisay_shop_url();
if ( function_exists( 'WC' ) && WC()->cart ) {
	$cart_count = (int) WC()->cart->get_cart_contents_count();
}

$label = $cart_count > 0
	? sprintf( /* translators: %d: cart items */ __( 'Корзина (%d)', 'lisay-margarita' ), $cart_count )
	: __( 'Корзина', 'lisay-margarita' );
?>
<div class="lisay-header-cart grid justify-items-end">
	<div class="type-nav col-start-1 row-start-1 inline-flex items-stretch border border-transparent p-0" aria-hidden="true">
		<span class="invisible inline-flex items-center p-2.5 md:px-4 md:py-2.5">
			<?php echo lisay_icon_shopping_bag(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			<span class="hidden md:inline"><?php esc_html_e( 'Корзина', 'lisay-margarita' ); ?></span>
		</span>
		<span class="invisible size-[calc(1.25em+1.25rem)] flex-none"></span>
	</div>
	<a
		href="<?php echo esc_url( $cart_url ); ?>"
		aria-label="<?php echo esc_attr( $label ); ?>"
		class="lisay-cart-link ripple-rect ripple-rect--on-dark type-nav col-start-1 row-start-1 inline-flex items-stretch justify-self-end border border-[color:var(--accent)] bg-[color:var(--accent)] p-0 text-white"
	>
		<span class="relative z-[1] inline-flex items-center p-2.5 md:px-4 md:py-2.5">
			<?php echo lisay_icon_shopping_bag(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			<span class="hidden md:inline"><?php esc_html_e( 'Корзина', 'lisay-margarita' ); ?></span>
		</span>
		<span
			class="lisay-cart-count relative z-[1] grid h-[calc(1.25em+1.25rem)] flex-none place-items-center overflow-hidden bg-[color:var(--ink)] type-nav leading-none text-white transition-[width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] <?php echo $cart_count > 0 ? 'w-[calc(1.25em+1.25rem)] opacity-100' : 'w-0 opacity-0'; ?>"
			<?php echo $cart_count > 0 ? '' : 'aria-hidden="true"'; ?>
		>
			<?php echo $cart_count > 0 ? esc_html( (string) $cart_count ) : '&nbsp;'; ?>
		</span>
	</a>
</div>