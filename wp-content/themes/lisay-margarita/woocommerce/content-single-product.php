<?php
/**
 * Single product — layout parity with Next /catalog/[slug].
 *
 * @package Lisay_Margarita
 */

defined( 'ABSPATH' ) || exit;

global $product;

if ( ! is_a( $product, WC_Product::class ) ) {
	return;
}

$images       = lisay_product_image_urls( $product );
$gallery      = $images !== array() ? $images : array();
$short        = $product->get_short_description();
$description  = $product->get_description();
$product_id   = $product->get_id();
$is_purchasable = $product->is_purchasable() && $product->is_in_stock();
$shop_url     = lisay_shop_url();
?>
<div id="product-<?php the_ID(); ?>" <?php wc_product_class( 'lisay-product-next', $product ); ?>>

	<div class="mx-auto w-full max-w-[1680px] pb-16 sm:px-10 sm:pb-24 sm:pt-32 lg:px-14">
		<!-- Mobile -->
		<div class="sm:hidden pt-[5.25rem] pb-24">
			<?php if ( $gallery !== array() ) : ?>
				<div class="relative aspect-[3/4] w-full overflow-hidden border-y border-[color:var(--line)] bg-[color:var(--paper)]">
					<img src="<?php echo esc_url( $gallery[0] ); ?>" alt="<?php echo esc_attr( $product->get_name() ); ?>" class="h-full w-full object-cover" />
				</div>
			<?php endif; ?>
			<div class="px-5 pt-6">
				<p class="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.02em] text-[color:var(--ink)]">
					<?php echo wp_kses_post( $product->get_price_html() ); ?>
				</p>
				<h1 class="mt-2 text-base font-medium leading-6 text-[color:var(--ink)]"><?php the_title(); ?></h1>
				<?php if ( $short ) : ?>
					<p class="mt-0.5 text-base font-normal leading-[1.625] text-[color:var(--ink-soft)]"><?php echo wp_kses_post( wp_strip_all_tags( $short ) ); ?></p>
				<?php endif; ?>
				<?php if ( $description ) : ?>
					<div class="lisay-prose mt-10"><?php echo wp_kses_post( wpautop( $description ) ); ?></div>
				<?php endif; ?>
			</div>
			<?php if ( $is_purchasable ) : ?>
				<div class="product-buy-bar fixed inset-x-0 bottom-0 z-[60] border-t border-[color:var(--line)] bg-white px-3 py-3 sm:hidden">
					<div class="mx-auto flex max-w-[1680px] gap-3">
						<form class="flex-1" method="post" action="<?php echo esc_url( apply_filters( 'woocommerce_add_to_cart_form_action', $product->get_permalink() ) ); ?>">
							<input type="hidden" name="add-to-cart" value="<?php echo esc_attr( (string) $product_id ); ?>" />
							<input type="hidden" name="lisay_buy_now" value="1" />
							<button type="submit" class="ripple-rect ripple-rect--on-dark type-nav w-full border border-[color:var(--accent)] bg-[color:var(--accent)] px-3 py-3.5 text-white">
								<span class="relative z-[1]"><?php esc_html_e( 'Купить', 'lisay-margarita' ); ?></span>
							</button>
						</form>
						<form class="flex-1" method="post" action="<?php echo esc_url( apply_filters( 'woocommerce_add_to_cart_form_action', $product->get_permalink() ) ); ?>">
							<input type="hidden" name="add-to-cart" value="<?php echo esc_attr( (string) $product_id ); ?>" />
							<button type="submit" class="ripple-rect type-nav w-full border border-[color:var(--accent)] bg-transparent px-3 py-3.5 text-[color:var(--ink)]">
								<span class="relative z-[1]"><?php esc_html_e( 'В корзину', 'lisay-margarita' ); ?></span>
							</button>
						</form>
					</div>
				</div>
			<?php endif; ?>
		</div>

		<!-- Desktop / tablet -->
		<div class="relative z-0 hidden px-5 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:items-start sm:gap-6 sm:px-0 md:gap-8 lg:grid-cols-[minmax(17rem,0.36fr)_minmax(0,0.64fr)] lg:gap-14 xl:gap-20">
			<aside class="flex flex-col overflow-hidden sm:sticky sm:top-28 sm:h-[calc(100svh-7rem)] sm:max-h-[calc(100svh-7rem)] sm:self-start">
				<div class="shrink-0">
					<a class="type-eyebrow inline-flex items-center gap-1.5 !leading-[1.25] text-[color:var(--muted)] transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( $shop_url ); ?>">
						<?php esc_html_e( '← Назад', 'lisay-margarita' ); ?>
					</a>
					<h1 class="type-title mt-8 text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.3] tracking-[-0.02em] text-[color:var(--ink)]"><?php the_title(); ?></h1>
					<?php if ( $short ) : ?>
						<p class="mt-4 max-w-md text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]"><?php echo wp_kses_post( wp_strip_all_tags( $short ) ); ?></p>
					<?php endif; ?>
					<p class="mt-8 type-title text-[clamp(1.75rem,3vw,2.35rem)] text-[color:var(--ink)]"><?php echo wp_kses_post( $product->get_price_html() ); ?></p>
					<?php if ( $is_purchasable ) : ?>
						<div class="mt-6 grid grid-cols-2 gap-3">
							<form method="post" action="<?php echo esc_url( apply_filters( 'woocommerce_add_to_cart_form_action', $product->get_permalink() ) ); ?>">
								<input type="hidden" name="add-to-cart" value="<?php echo esc_attr( (string) $product_id ); ?>" />
								<input type="hidden" name="lisay_buy_now" value="1" />
								<button type="submit" class="ripple-rect ripple-rect--on-dark type-nav w-full border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white">
									<span class="relative z-[1]"><?php esc_html_e( 'Купить', 'lisay-margarita' ); ?></span>
								</button>
							</form>
							<form method="post" action="<?php echo esc_url( apply_filters( 'woocommerce_add_to_cart_form_action', $product->get_permalink() ) ); ?>">
								<input type="hidden" name="add-to-cart" value="<?php echo esc_attr( (string) $product_id ); ?>" />
								<button type="submit" class="ripple-rect type-nav w-full border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]">
									<span class="relative z-[1]"><?php esc_html_e( 'В корзину', 'lisay-margarita' ); ?></span>
								</button>
							</form>
						</div>
					<?php endif; ?>
				</div>
				<?php if ( $description ) : ?>
					<div class="min-h-0 flex-1 overflow-y-auto pt-8 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
						<?php echo wp_kses_post( wpautop( $description ) ); ?>
					</div>
				<?php endif; ?>
			</aside>

			<?php if ( $gallery !== array() ) : ?>
				<div class="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4 xl:gap-5">
					<?php foreach ( $gallery as $i => $src ) : ?>
						<div class="relative aspect-[3/4] w-full overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)]">
							<img src="<?php echo esc_url( $src ); ?>" alt="<?php echo esc_attr( $i === 0 ? $product->get_name() : '' ); ?>" class="h-full w-full object-cover" loading="<?php echo $i < 2 ? 'eager' : 'lazy'; ?>" decoding="async" />
						</div>
					<?php endforeach; ?>
				</div>
			<?php else : ?>
				<div class="relative aspect-[3/4] w-full overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper-soft)]">
					<div class="absolute inset-0 flex items-center justify-center p-8">
						<p class="font-[family-name:var(--font-serif)] text-[clamp(5rem,14vw,9rem)] italic leading-none text-[color:var(--ink)]/20">
							<?php echo esc_html( mb_substr( $product->get_name(), 0, 1 ) ); ?>
						</p>
					</div>
				</div>
			<?php endif; ?>
		</div>
	</div>
</div>

<?php do_action( 'woocommerce_after_single_product' ); ?>