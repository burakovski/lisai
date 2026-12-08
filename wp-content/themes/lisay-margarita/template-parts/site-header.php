<?php
/**
 * Site header (B1).
 *
 * @package Lisay_Margarita
 */

$cart_count = 0;
$cart_url   = lisay_shop_url();
if ( function_exists( 'WC' ) && WC()->cart ) {
	$cart_count = (int) WC()->cart->get_cart_contents_count();
	$cart_url   = (string) wc_get_cart_url();
}
?>
<header class="site-header fixed inset-x-0 top-0 z-50 border-b border-[color:var(--line)] bg-white">
	<div class="mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 py-5 md:px-10 lg:px-14">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="min-w-0 shrink-0" aria-label="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">
			<img
				src="<?php echo esc_url( LISAY_THEME_URI . '/assets/images/logo.svg' ); ?>"
				alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>"
				width="684"
				height="231"
				class="h-11 w-auto"
				decoding="async"
			/>
		</a>

		<nav class="hidden items-center gap-1 lg:flex" aria-label="<?php esc_attr_e( 'Основное меню', 'lisay-margarita' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'flex items-center gap-1',
					'fallback_cb'    => 'lisay_primary_menu_fallback',
					'depth'          => 1,
				)
			);
			?>
		</nav>

		<div class="flex items-center gap-3">
			<?php if ( is_active_sidebar( 'header-currency' ) ) : ?>
				<div class="hidden lg:block">
					<?php dynamic_sidebar( 'header-currency' ); ?>
				</div>
			<?php endif; ?>

			<?php if ( function_exists( 'WC' ) ) : ?>
				<a
					href="<?php echo esc_url( $cart_url ); ?>"
					class="relative grid h-11 w-11 place-items-center border border-[color:var(--line)] text-[color:var(--ink)] transition hover:border-[color:var(--accent)]"
					aria-label="<?php esc_attr_e( 'Корзина', 'lisay-margarita' ); ?>"
				>
					<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
						<path d="M6 6h15l-1.5 9h-12L6 6Z" />
						<path d="M6 6 5 3H2" />
						<circle cx="9" cy="20" r="1.25" />
						<circle cx="17" cy="20" r="1.25" />
					</svg>
					<span class="lisay-cart-count absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-[color:var(--accent)] px-1 text-[11px] font-medium leading-none text-white<?php echo $cart_count > 0 ? '' : ' hidden'; ?>" aria-hidden="true">
						<?php echo esc_html( (string) $cart_count ); ?>
					</span>
				</a>
			<?php endif; ?>

			<button
				type="button"
				class="grid h-11 w-11 place-items-center border border-[color:var(--line)] lg:hidden"
				aria-expanded="false"
				aria-controls="site-mobile-nav"
				data-lisay-nav-toggle
			>
				<span class="sr-only"><?php esc_html_e( 'Меню', 'lisay-margarita' ); ?></span>
				<span class="flex flex-col gap-1.5" aria-hidden="true">
					<span class="block h-px w-5 bg-[color:var(--ink)]"></span>
					<span class="block h-px w-5 bg-[color:var(--ink)]"></span>
				</span>
			</button>
		</div>
	</div>

	<div id="site-mobile-nav" class="hidden border-t border-[color:var(--line)] bg-white lg:hidden" data-lisay-nav-panel>
		<nav class="mx-auto max-w-[1680px] px-5 py-4 md:px-10" aria-label="<?php esc_attr_e( 'Мобильное меню', 'lisay-margarita' ); ?>">
			<?php
			wp_nav_menu(
				array(
					'theme_location' => 'primary',
					'container'      => false,
					'menu_class'     => 'flex flex-col gap-2',
					'fallback_cb'    => 'lisay_primary_menu_fallback',
					'depth'          => 1,
				)
			);
			?>
		</nav>
	</div>
</header>