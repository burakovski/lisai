<?php
/**
 * Site header (B1).
 *
 * @package Lisay_Margarita
 */

$is_front   = is_front_page();
$over_dark  = is_page( 'contacts' );
$hdr_class  = 'site-header inset-x-0 top-0 z-50 border-b';
if ( $over_dark ) {
	$hdr_class .= ' fixed border-transparent bg-transparent shadow-none';
} elseif ( $is_front ) {
	$hdr_class .= ' header-hero-fade absolute border-transparent bg-transparent shadow-none';
} else {
	$hdr_class .= ' fixed border-[color:var(--line)] bg-white';
}

?>
<header class="<?php echo esc_attr( $hdr_class ); ?>" data-lisay-header>
	<div class="mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 py-5 md:px-10 lg:px-14">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="min-w-0 shrink-0" aria-label="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">
			<img
				src="<?php echo esc_url( LISAY_THEME_URI . '/assets/images/logo.svg' ); ?>"
				alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>"
				width="684"
				height="231"
				class="h-11 w-auto<?php echo $over_dark ? ' brightness-0 invert' : ''; ?>"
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
				<?php get_template_part( 'template-parts/header', 'cart' ); ?>
			<?php endif; ?>

			<button
				type="button"
				class="relative z-[3] inline-flex h-10 w-10 items-center justify-center lg:hidden"
				aria-expanded="false"
				aria-controls="site-mobile-nav"
				data-lisay-nav-toggle
			>
				<span class="sr-only"><?php esc_html_e( 'Меню', 'lisay-margarita' ); ?></span>
				<span class="flex flex-col gap-1.5" aria-hidden="true" data-lisay-nav-icon>
					<span class="block h-px w-5 transition-transform duration-300 <?php echo $over_dark ? 'bg-white' : 'bg-[color:var(--ink)]'; ?>"></span>
					<span class="block h-px w-5 transition-transform duration-300 <?php echo $over_dark ? 'bg-white' : 'bg-[color:var(--ink)]'; ?>"></span>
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