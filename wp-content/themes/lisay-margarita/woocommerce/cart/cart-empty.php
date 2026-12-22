<?php
/**
 * Empty cart — Next parity.
 *
 * @package Lisay_Margarita
 */

defined( 'ABSPATH' ) || exit;

$shop_url = lisay_shop_url();
$empty_img = lisay_public_url( 'images/cart/empty.avif' );
?>
<div class="lisay-cart-empty pb-16 md:pb-24">
	<div class="flex min-h-[calc(100svh-5.25rem)] flex-col mt-[5.25rem]">
		<div class="relative min-h-0 w-full flex-1 overflow-hidden">
			<img src="<?php echo esc_url( $empty_img ); ?>" alt="" class="h-full w-full object-cover" />
		</div>
		<div class="mx-auto w-full max-w-[1680px] shrink-0 px-5 pb-10 pt-8 md:px-10 md:pb-12 md:pt-10 lg:px-14">
			<div class="mx-auto flex max-w-xl flex-col items-center text-center">
				<h1 class="type-title text-[clamp(1.75rem,4vw,2.25rem)] text-[color:var(--ink)]">
					<?php esc_html_e( 'В корзине пока ничего нет', 'lisay-margarita' ); ?>
				</h1>
				<p class="mt-3 max-w-md text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
					<?php esc_html_e( 'Возможно, именно сейчас самое время найти то, что откликнется вашему сердцу.', 'lisay-margarita' ); ?>
				</p>
				<a href="<?php echo esc_url( $shop_url ); ?>" class="ripple-rect ripple-rect--on-dark type-nav mt-8 inline-flex items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white">
					<span class="relative z-[1] whitespace-nowrap"><?php esc_html_e( 'Перейти в каталог', 'lisay-margarita' ); ?></span>
				</a>
			</div>
		</div>
	</div>
	<div class="mx-auto w-full max-w-[1680px] px-5 md:px-10 lg:px-14">
		<section class="mt-0">
			<h2 class="type-title text-[clamp(1.75rem,4vw,2.5rem)] text-[color:var(--ink)]">
				<?php esc_html_e( 'Познакомьтесь с нашим оракулом', 'lisay-margarita' ); ?>
			</h2>
			<?php lisay_render_catalog_cards(); ?>
		</section>
	</div>
</div>