<?php
/**
 * Product card in catalog grid.
 *
 * @package Lisay_Margarita
 */

defined( 'ABSPATH' ) || exit;

global $product;

if ( ! is_a( $product, WC_Product::class ) || ! $product->is_visible() ) {
	return;
}
?>
<li <?php wc_product_class( 'group !float-none !m-0 !w-full list-none', $product ); ?>>
	<a class="flex flex-col gap-4" href="<?php echo esc_url( get_the_permalink() ); ?>">
		<div class="relative aspect-[520/659] w-full overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)]">
			<div class="absolute inset-5 overflow-hidden md:inset-6 lg:inset-8">
				<?php
				$card_img = lisay_product_card_image_url( $product );
				if ( $card_img !== '' ) {
					printf(
						'<img src="%s" alt="%s" class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" loading="lazy" decoding="async" />',
						esc_url( $card_img ),
						esc_attr( $product->get_name() )
					);
				} else {
					echo woocommerce_get_product_thumbnail(
						'woocommerce_thumbnail',
						array(
							'class' => 'h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]',
						)
					);
				}
				?>
			</div>
		</div>

		<div class="flex flex-col gap-2 text-[color:var(--ink)]">
			<p class="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.02em]">
				<?php echo esc_html( lisay_format_price( (float) $product->get_price() ) ); ?>
			</p>
			<div class="flex flex-col gap-0.5">
				<p class="text-base font-medium leading-6">
					<?php echo esc_html( lisay_product_list_title( $product ) ); ?>
				</p>
				<?php if ( $product->get_short_description() ) : ?>
					<p class="text-base font-normal leading-[1.625] text-[color:var(--ink-soft)]">
						<?php echo wp_kses_post( wp_strip_all_tags( $product->get_short_description() ) ); ?>
					</p>
				<?php endif; ?>
			</div>
		</div>
	</a>
</li>