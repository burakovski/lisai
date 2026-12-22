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
$back_url     = home_url( '/' );
$specs        = lisay_product_specs( $product );
$is_oracle    = str_contains( $product->get_slug(), 'orakul' ) || str_contains( $product->get_slug(), 'sertifikat' );
$price_plain  = wp_strip_all_tags( $product->get_price_html() );
$chrome_btn   = 'grid size-11 shrink-0 place-items-center border border-[color:var(--line)] bg-white text-[color:var(--ink)] transition hover:border-[color:var(--ink)]';
$oracle_faq   = array(
	array(
		'q' => 'Что входит в комплект?',
		'a' => 'Колода карт, проводник по оракулу и упаковка.',
	),
	array(
		'q' => 'Это предсказания?',
		'a' => 'Нет. Оракул направляет внимание к присутствию и к выбору Любви — без приговора.',
	),
	array(
		'q' => 'Как доставка и оплата?',
		'a' => 'Физический комплект отправляется почтой. Подробности — на странице доставки.',
	),
);
?>
<div id="product-<?php the_ID(); ?>" <?php wc_product_class( 'lisay-product-next', $product ); ?>>

	<div class="mx-auto w-full max-w-[1680px] pb-16 sm:px-10 sm:pb-24 sm:pt-32 lg:px-14">
		<!-- Mobile -->
		<div
			class="sm:hidden pb-24"
			data-lisay-mobile-hero
			data-title="<?php echo esc_attr( $product->get_name() ); ?>"
			data-price="<?php echo esc_attr( $price_plain ); ?>"
			data-shop-url="<?php echo esc_url( $back_url ); ?>"
		>
			<?php if ( $gallery !== array() ) : ?>
				<div
					class="relative aspect-[3/4] w-full overflow-hidden border-b border-[color:var(--line)] bg-[color:var(--paper)]"
					data-lisay-mobile-hero-stage
					data-lisay-product-gallery
					data-images="<?php echo esc_attr( wp_json_encode( $gallery ) ); ?>"
					data-alt="<?php echo esc_attr( $product->get_name() ); ?>"
				>
					<button type="button" class="absolute inset-0 cursor-zoom-in" data-lisay-gallery-index="0" aria-label="<?php esc_attr_e( 'Открыть фото 1', 'lisay-margarita' ); ?>">
						<img src="<?php echo esc_url( $gallery[0] ); ?>" alt="<?php echo esc_attr( $product->get_name() ); ?>" class="h-full w-full object-cover" />
					</button>
					<div class="absolute top-4 left-4 z-[1] transition-opacity duration-300 opacity-100" data-lisay-hero-chrome>
						<a href="<?php echo esc_url( $back_url ); ?>" class="<?php echo esc_attr( $chrome_btn ); ?>" aria-label="<?php esc_attr_e( 'Назад', 'lisay-margarita' ); ?>">←</a>
					</div>
					<div class="absolute top-4 right-4 z-[1] transition-opacity duration-300 opacity-100" data-lisay-hero-chrome>
						<button type="button" class="<?php echo esc_attr( $chrome_btn ); ?>" data-lisay-share aria-label="<?php esc_attr_e( 'Поделиться', 'lisay-margarita' ); ?>">↗</button>
					</div>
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
				<?php if ( $specs !== array() ) : ?>
					<dl class="lisay-product-specs mt-10 space-y-0 border-y border-[color:var(--line)]">
						<?php foreach ( $specs as $i => $spec ) : ?>
							<div class="border-b border-[color:var(--line)] last:border-b-0">
								<button type="button" class="lisay-spec-trigger flex w-full items-center justify-between gap-4 py-4 text-left" aria-expanded="<?php echo $i === 0 ? 'true' : 'false'; ?>" data-lisay-spec-trigger>
									<span class="type-eyebrow text-[color:var(--ink)]"><?php echo esc_html( $spec['label'] ); ?></span>
									<span class="text-[color:var(--muted)]" aria-hidden="true">+</span>
								</button>
								<div class="lisay-spec-panel overflow-hidden pb-4 text-base leading-relaxed text-[color:var(--ink-soft)] <?php echo $i === 0 ? '' : 'hidden'; ?>" data-lisay-spec-panel>
									<?php echo esc_html( $spec['text'] ); ?>
								</div>
							</div>
						<?php endforeach; ?>
					</dl>
				<?php elseif ( $description ) : ?>
					<div class="lisay-prose mt-10"><?php echo wp_kses_post( wpautop( $description ) ); ?></div>
				<?php endif; ?>
			</div>
			<?php if ( $is_oracle ) : ?>
				<div class="mt-12 px-5">
					<h2 class="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]"><?php esc_html_e( 'Вопросы о продукте', 'lisay-margarita' ); ?></h2>
					<div class="lisay-faq mt-8 divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]" data-lisay-faq>
						<?php foreach ( $oracle_faq as $item ) :
							?>
							<div class="lisay-faq-item">
								<button type="button" class="flex w-full items-center justify-between gap-6 py-6 text-left transition hover:opacity-70" aria-expanded="false" data-lisay-faq-trigger>
									<span class="type-lead max-w-[40rem] text-[clamp(1.1rem,1.6vw,1.35rem)] text-[color:var(--ink)]"><?php echo esc_html( $item['q'] ); ?></span>
									<?php echo lisay_icon_guidance_heart(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
								</button>
								<div class="lisay-faq-panel grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out" role="region">
									<div class="overflow-hidden">
										<p class="w-full pb-6 text-base leading-relaxed text-[color:var(--muted)]"><?php echo esc_html( $item['a'] ); ?></p>
									</div>
								</div>
							</div>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endif; ?>
			<?php if ( count( $gallery ) > 1 ) : ?>
				<div class="mt-10 px-5">
					<div
						class="grid grid-cols-1 gap-3"
						data-lisay-product-gallery
						data-images="<?php echo esc_attr( wp_json_encode( $gallery ) ); ?>"
						data-alt="<?php echo esc_attr( $product->get_name() ); ?>"
					>
						<?php foreach ( array_slice( $gallery, 1 ) as $i => $src ) : ?>
							<?php $full_index = $i + 1; ?>
							<button type="button" class="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)]" data-lisay-gallery-index="<?php echo esc_attr( (string) $full_index ); ?>" aria-label="<?php echo esc_attr( sprintf( __( 'Открыть фото %d', 'lisay-margarita' ), $full_index + 1 ) ); ?>">
								<img src="<?php echo esc_url( $src ); ?>" alt="" class="h-full w-full object-cover" loading="lazy" decoding="async" />
							</button>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endif; ?>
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
					<a class="type-eyebrow inline-flex items-center gap-1.5 !leading-[1.25] text-[color:var(--muted)] transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( $back_url ); ?>">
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
				<?php if ( $specs !== array() ) : ?>
					<div class="min-h-0 flex-1 overflow-y-auto pt-8">
						<dl class="lisay-product-specs space-y-0 border-t border-[color:var(--line)]">
							<?php foreach ( $specs as $i => $spec ) : ?>
								<div class="border-b border-[color:var(--line)]">
									<button type="button" class="lisay-spec-trigger flex w-full items-center justify-between gap-4 py-4 text-left" aria-expanded="<?php echo $i === 0 ? 'true' : 'false'; ?>" data-lisay-spec-trigger>
										<span class="type-eyebrow text-[color:var(--ink)]"><?php echo esc_html( $spec['label'] ); ?></span>
										<span class="text-[color:var(--muted)]" aria-hidden="true">+</span>
									</button>
									<div class="lisay-spec-panel overflow-hidden pb-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] <?php echo $i === 0 ? '' : 'hidden'; ?>" data-lisay-spec-panel>
										<?php echo esc_html( $spec['text'] ); ?>
									</div>
								</div>
							<?php endforeach; ?>
						</dl>
					</div>
				<?php elseif ( $description ) : ?>
					<div class="min-h-0 flex-1 overflow-y-auto pt-8 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
						<?php echo wp_kses_post( wpautop( $description ) ); ?>
					</div>
				<?php endif; ?>
			</aside>

			<?php if ( $gallery !== array() ) : ?>
				<div
					class="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4 xl:gap-5"
					data-lisay-product-gallery
					data-images="<?php echo esc_attr( wp_json_encode( $gallery ) ); ?>"
					data-alt="<?php echo esc_attr( $product->get_name() ); ?>"
				>
					<?php foreach ( $gallery as $i => $src ) : ?>
						<button
							type="button"
							class="relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)] text-left"
							data-lisay-gallery-index="<?php echo esc_attr( (string) $i ); ?>"
							aria-label="<?php echo esc_attr( sprintf( __( 'Открыть фото %d', 'lisay-margarita' ), $i + 1 ) ); ?>"
						>
							<img src="<?php echo esc_url( $src ); ?>" alt="<?php echo esc_attr( $i === 0 ? $product->get_name() : '' ); ?>" class="h-full w-full object-cover" loading="<?php echo $i < 2 ? 'eager' : 'lazy'; ?>" decoding="async" />
						</button>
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

		<?php if ( $is_oracle ) : ?>
			<div class="relative z-10 mt-16 hidden px-5 sm:mt-24 sm:block sm:px-0 max-sm:hidden">
				<h2 class="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]"><?php esc_html_e( 'Вопросы о продукте', 'lisay-margarita' ); ?></h2>
				<div class="lisay-faq mt-8 divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]" data-lisay-faq>
					<?php foreach ( $oracle_faq as $item ) : ?>
						<div class="lisay-faq-item">
							<button type="button" class="flex w-full items-center justify-between gap-6 py-6 text-left transition hover:opacity-70" aria-expanded="false" data-lisay-faq-trigger>
								<span class="type-lead max-w-[40rem] text-[clamp(1.1rem,1.6vw,1.35rem)] text-[color:var(--ink)]"><?php echo esc_html( $item['q'] ); ?></span>
								<?php echo lisay_icon_guidance_heart(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</button>
							<div class="lisay-faq-panel grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out" role="region">
								<div class="overflow-hidden">
									<p class="w-full pb-6 text-base leading-relaxed text-[color:var(--muted)]"><?php echo esc_html( $item['a'] ); ?></p>
								</div>
							</div>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		<?php endif; ?>
	</div>
</div>

<?php do_action( 'woocommerce_after_single_product' ); ?>