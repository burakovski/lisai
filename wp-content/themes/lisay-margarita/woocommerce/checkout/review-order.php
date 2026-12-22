<?php
/**
 * Order review in checkout aside.
 *
 * @package Lisay_Margarita
 * @version 5.2.0
 */

defined( 'ABSPATH' ) || exit;

$checkout = WC()->checkout();
?>
<ul class="mt-6 list-none space-y-5 p-0">
	<?php
	foreach ( WC()->cart->get_cart() as $cart_item_key => $cart_item ) {
		$product = $cart_item['data'];
		if ( ! $product instanceof WC_Product ) {
			continue;
		}
		$qty       = (int) $cart_item['quantity'];
		$image_url = lisay_product_card_image_url( $product );
		$title     = lisay_product_list_title( $product );
		$permalink = $product->is_visible() ? $product->get_permalink() : '';
		$unit      = (float) $product->get_price();
		?>
		<li class="flex gap-4">
			<?php if ( $permalink ) : ?>
				<a href="<?php echo esc_url( $permalink ); ?>" class="relative aspect-[520/659] w-16 shrink-0 overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper-soft)] sm:w-20">
					<?php if ( $image_url ) : ?>
						<img src="<?php echo esc_url( $image_url ); ?>" alt="" class="h-full w-full object-cover" loading="lazy" />
					<?php endif; ?>
				</a>
			<?php endif; ?>
			<div class="min-w-0 flex-1">
				<p class="text-sm font-medium leading-snug text-[color:var(--ink)]"><?php echo esc_html( $title ); ?></p>
				<p class="mt-1 text-sm text-[color:var(--ink-soft)]">
					<?php echo esc_html( (string) $qty ); ?> × <?php echo esc_html( lisay_format_price( $unit ) ); ?>
				</p>
			</div>
		</li>
		<?php
	}
	?>
</ul>

<?php
$count     = WC()->cart->get_cart_contents_count();
$weight_kg = lisay_cart_weight_kg();
$needs_ship = WC()->cart->needs_shipping();
$total     = (float) WC()->cart->get_cart_contents_total();
?>
<dl class="mt-8 space-y-3 border-t border-[color:var(--line)] pt-6 text-[0.95rem] text-[color:var(--ink-soft)] md:text-[1.05rem]">
	<div class="flex items-baseline justify-between gap-4">
		<dt><?php esc_html_e( 'Товары', 'lisay-margarita' ); ?></dt>
		<dd class="tabular-nums text-[color:var(--ink)]"><?php echo esc_html( (string) $count ); ?></dd>
	</div>
	<?php if ( $weight_kg > 0 ) : ?>
		<div class="flex items-baseline justify-between gap-4">
			<dt><?php esc_html_e( 'Вес', 'lisay-margarita' ); ?></dt>
			<dd class="tabular-nums text-[color:var(--ink)]"><?php echo esc_html( lisay_format_weight_kg( $weight_kg ) ); ?></dd>
		</div>
	<?php endif; ?>
	<?php if ( $needs_ship ) : ?>
		<div class="flex items-baseline justify-between gap-4">
			<dt><?php esc_html_e( 'Доставка', 'lisay-margarita' ); ?></dt>
			<dd class="text-[color:var(--ink)]"><?php esc_html_e( 'Белпочта', 'lisay-margarita' ); ?></dd>
		</div>
	<?php endif; ?>
	<div class="flex items-baseline justify-between gap-4">
		<dt><?php esc_html_e( 'Итого', 'lisay-margarita' ); ?></dt>
		<dd class="type-title text-[clamp(1.5rem,3vw,2rem)] tabular-nums text-[color:var(--ink)]">
			<?php echo esc_html( lisay_format_price( $total ) ); ?>
		</dd>
	</div>
</dl>

<div class="lisay-place-order mt-8">
	<?php wc_get_template( 'checkout/payment.php', array( 'checkout' => $checkout ) ); ?>
</div>

<p class="mt-3">
	<a href="<?php echo esc_url( wc_get_cart_url() ); ?>" class="ripple-rect type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]">
		<span class="relative z-[1] whitespace-nowrap"><?php esc_html_e( 'Вернуться в корзину', 'lisay-margarita' ); ?></span>
	</a>
</p>