<?php
/**
 * Cart page — Next /cart parity.
 *
 * @package Lisay_Margarita
 * @version 10.0.0
 */

defined( 'ABSPATH' ) || exit;

do_action( 'woocommerce_before_cart' );

if ( WC()->cart->is_empty() ) {
	wc_get_template( 'cart/cart-empty.php' );
	do_action( 'woocommerce_after_cart' );
	return;
}

$count      = WC()->cart->get_cart_contents_count();
$weight_kg  = lisay_cart_weight_kg();
$total      = (float) WC()->cart->get_cart_contents_total();
$summary    = lisay_items_count_label( $count );
if ( $weight_kg > 0 ) {
	$summary .= ' · ' . lisay_format_weight_kg( $weight_kg );
}
?>
<div class="lisay-cart-filled" data-lisay-cart-page>
	<h1 class="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
		<?php esc_html_e( 'Корзина', 'lisay-margarita' ); ?>
	</h1>

	<form class="woocommerce-cart-form mt-12 md:mt-16" action="<?php echo esc_url( wc_get_cart_url() ); ?>" method="post">
		<?php do_action( 'woocommerce_before_cart_table' ); ?>

		<div
			class="flex flex-wrap items-start gap-10 lg:gap-14 xl:gap-20"
			data-lisay-cart-layout
		>
			<ul class="flex min-w-0 flex-[1_1_28rem] list-none flex-col gap-8 p-0 md:gap-10" data-lisay-cart-list>
				<?php
				foreach ( WC()->cart->get_cart() as $cart_item_key => $cart_item ) {
					$product = $cart_item['data'];
					if ( ! $product instanceof WC_Product ) {
						continue;
					}
					$product_id   = $product->get_id();
					$permalink    = $product->is_visible() ? $product->get_permalink() : '';
					$qty          = (int) $cart_item['quantity'];
					$line_total   = (float) $cart_item['line_total'];
					$unit_price   = (float) $product->get_price();
					$image_url    = lisay_product_card_image_url( $product );
					$title        = lisay_product_list_title( $product );
					?>
					<li class="lisay-cart-line @container/line grid grid-cols-[minmax(5.5rem,7.5rem)_minmax(0,1fr)] items-start gap-x-4 gap-y-3 sm:grid-cols-[minmax(7rem,9.5rem)_minmax(0,1fr)] sm:gap-x-5 md:gap-x-6">
						<?php if ( $permalink ) : ?>
							<a href="<?php echo esc_url( $permalink ); ?>" class="relative aspect-[520/659] w-full overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)]">
								<div class="absolute inset-3 overflow-hidden sm:inset-4">
									<?php if ( $image_url ) : ?>
										<img src="<?php echo esc_url( $image_url ); ?>" alt="" class="h-full w-full object-cover" loading="lazy" decoding="async" />
									<?php else : ?>
										<div class="h-full w-full bg-[color:var(--paper-soft)]" aria-hidden="true"></div>
									<?php endif; ?>
								</div>
							</a>
						<?php endif; ?>

						<div class="flex min-w-0 flex-col gap-2 text-[color:var(--ink)]">
							<p class="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.02em]">
								<?php echo esc_html( lisay_format_price( $line_total ) ); ?>
							</p>
							<div class="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between xl:gap-6">
								<div class="flex min-w-0 flex-col gap-0.5">
									<?php if ( $permalink ) : ?>
										<a href="<?php echo esc_url( $permalink ); ?>" class="text-base font-medium leading-6 transition hover:opacity-70">
											<?php echo esc_html( $title ); ?>
										</a>
									<?php else : ?>
										<span class="text-base font-medium leading-6"><?php echo esc_html( $title ); ?></span>
									<?php endif; ?>
									<p class="text-base font-normal leading-[1.625] text-[color:var(--ink-soft)]">
										<?php echo esc_html( lisay_format_price( $unit_price ) ); ?> · <?php esc_html_e( 'шт.', 'lisay-margarita' ); ?>
									</p>
								</div>
								<?php get_template_part( 'template-parts/cart', 'line-controls', array( 'cart_item_key' => $cart_item_key, 'qty' => $qty, 'product_id' => $product_id, 'class' => 'hidden shrink-0 flex-nowrap items-center gap-3 @min-[22rem]/line:flex' ) ); ?>
							</div>
						</div>
						<?php
						get_template_part(
							'template-parts/cart',
							'line-controls',
							array(
								'cart_item_key' => $cart_item_key,
								'qty'           => $qty,
								'product_id'    => $product_id,
								'class'         => 'col-span-2 col-start-1 row-start-2 flex flex-nowrap items-center gap-3 @min-[22rem]/line:hidden',
							)
						);
						?>
					</li>
					<?php
				}
				?>
			</ul>

			<aside
				class="w-full basis-[22rem] shrink grow-0 border border-[color:var(--line)] bg-[color:var(--paper)] p-7 md:p-8 lg:sticky lg:top-28 xl:basis-[400px]"
				data-lisay-cart-aside
			>
				<p class="type-title text-[clamp(1.75rem,3vw,2.35rem)] text-[color:var(--ink)]">
					<?php echo esc_html( lisay_format_price( $total ) ); ?>
				</p>
				<dl class="mt-6 space-y-3 text-[0.95rem] text-[color:var(--ink-soft)] md:text-[1.05rem]">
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
				</dl>

				<div class="mt-8 flex flex-col gap-3">
					<a href="<?php echo esc_url( wc_get_checkout_url() ); ?>" class="ripple-rect ripple-rect--on-dark type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white">
						<span class="relative z-[1] whitespace-nowrap"><?php esc_html_e( 'К оформлению', 'lisay-margarita' ); ?></span>
					</a>
					<a href="<?php echo esc_url( wc_get_cart_url() ); ?>?empty-cart=1" class="ripple-rect type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]">
						<span class="relative z-[1] whitespace-nowrap"><?php esc_html_e( 'Очистить', 'lisay-margarita' ); ?></span>
					</a>
				</div>
			</aside>
		</div>

		<?php foreach ( WC()->cart->get_cart() as $cart_item_key => $cart_item ) : ?>
			<input type="hidden" name="cart[<?php echo esc_attr( $cart_item_key ); ?>][qty]" value="<?php echo esc_attr( (string) $cart_item['quantity'] ); ?>" data-lisay-cart-qty="<?php echo esc_attr( $cart_item_key ); ?>" />
		<?php endforeach; ?>

		<button type="submit" class="hidden" name="update_cart" value="<?php esc_attr_e( 'Update cart', 'woocommerce' ); ?>" data-lisay-cart-update><?php esc_html_e( 'Update cart', 'woocommerce' ); ?></button>
		<?php wp_nonce_field( 'woocommerce-cart', 'woocommerce-cart-nonce' ); ?>

		<?php do_action( 'woocommerce_cart_actions' ); ?>
		<?php do_action( 'woocommerce_after_cart_table' ); ?>
	</form>

	<section class="mt-16 md:mt-24">
		<h2 class="type-title text-[clamp(1.75rem,4vw,2.5rem)] text-[color:var(--ink)]">
			<?php esc_html_e( 'Познакомьтесь с нашим оракулом', 'lisay-margarita' ); ?>
		</h2>
		<?php lisay_render_catalog_cards(); ?>
	</section>

	<div
		class="product-buy-bar fixed inset-x-0 bottom-0 z-[60] hidden border-t border-[color:var(--line)] bg-white px-3 py-3"
		data-lisay-cart-compact-bar
		aria-hidden="true"
	>
		<div class="mx-auto flex max-w-[1680px] flex-col gap-3">
			<div class="flex min-w-0 items-baseline gap-x-3">
				<p class="shrink-0 text-[clamp(1.35rem,3.5vw,1.75rem)] font-medium leading-[1.22] tracking-[-0.02em] text-[color:var(--ink)]" data-lisay-cart-compact-total>
					<?php echo esc_html( lisay_format_price( $total ) ); ?>
				</p>
				<p class="min-w-0 truncate text-sm text-[color:var(--ink-soft)]"><?php echo esc_html( $summary ); ?></p>
			</div>
			<div class="flex gap-3">
				<button type="button" class="ripple-rect type-nav inline-flex w-auto shrink-0 items-center justify-center border border-[color:var(--accent)] bg-transparent px-4 py-3.5 text-[color:var(--ink)]" data-lisay-cart-clear>
					<span class="relative z-[1] whitespace-nowrap"><?php esc_html_e( 'Очистить', 'lisay-margarita' ); ?></span>
				</button>
				<a href="<?php echo esc_url( wc_get_checkout_url() ); ?>" class="ripple-rect ripple-rect--on-dark type-nav inline-flex min-w-0 flex-1 items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-4 py-3.5 text-white">
					<span class="relative z-[1] whitespace-nowrap"><?php esc_html_e( 'К оформлению', 'lisay-margarita' ); ?></span>
				</a>
			</div>
		</div>
	</div>
</div>
<?php
do_action( 'woocommerce_after_cart' );