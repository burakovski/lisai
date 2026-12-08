<?php
/**
 * WooCommerce cart fragment for header badge.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_filter(
	'woocommerce_add_to_cart_fragments',
	static function ( array $fragments ): array {
		if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
			return $fragments;
		}

		$count = (int) WC()->cart->get_cart_contents_count();
		ob_start();
		?>
		<span class="lisay-cart-count absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-[color:var(--accent)] px-1 text-[11px] font-medium leading-none text-white<?php echo $count > 0 ? '' : ' hidden'; ?>" aria-hidden="true">
			<?php echo esc_html( (string) $count ); ?>
		</span>
		<?php
		$fragments['span.lisay-cart-count'] = (string) ob_get_clean();
		return $fragments;
	}
);