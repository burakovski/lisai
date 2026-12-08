<?php
/**
 * Home hero.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$c       = lisay_home_content();
$hero    = $c['hero'];
$img     = lisay_public_url( 'images/margarita-v2.avif' );
$cta_url = lisay_shop_url();
?>
<section id="hero" class="relative isolate min-h-[100svh] overflow-x-hidden bg-white md:[@media(max-height:820px)]:min-h-0">
	<div
		class="pointer-events-none absolute inset-y-0 right-0 hidden w-[72%] md:block"
		style="mask-image:linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.04) 10%, rgba(0,0,0,0.18) 22%, rgba(0,0,0,0.4) 36%, rgba(0,0,0,0.7) 52%, rgba(0,0,0,0.92) 68%, #000 82%);-webkit-mask-image:linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.04) 10%, rgba(0,0,0,0.18) 22%, rgba(0,0,0,0.4) 36%, rgba(0,0,0,0.7) 52%, rgba(0,0,0,0.92) 68%, #000 82%)"
		aria-hidden="true"
	>
		<img src="<?php echo esc_url( $img ); ?>" alt="" class="reveal-soft absolute inset-0 h-full w-full object-cover object-[48%_16%]" decoding="async" fetchpriority="high" />
		<div class="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-white/80 to-transparent"></div>
		<div class="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/18 via-white/6 to-transparent"></div>
		<?php lisay_smoke( array( 'intensity' => 'soft', 'tone' => 'light', 'class' => 'opacity-20' ) ); ?>
	</div>

	<div class="pointer-events-none absolute inset-x-0 top-0 h-[100svh] md:hidden" aria-hidden="true">
		<img src="<?php echo esc_url( $img ); ?>" alt="" class="absolute inset-0 h-full w-full object-cover object-[50%_18%]" decoding="async" fetchpriority="high" />
		<div class="absolute inset-0 bg-gradient-to-b from-white/25 via-white/40 to-white"></div>
		<?php lisay_smoke( array( 'intensity' => 'soft', 'tone' => 'light', 'class' => 'opacity-20' ) ); ?>
	</div>

	<div class="relative z-[2]">
		<div class="mx-auto flex min-h-[100svh] max-w-[1680px] flex-col justify-end px-5 pb-10 pt-[120px] md:justify-between md:px-10 md:pb-16 md:pt-28 lg:px-14 md:[@media(max-height:820px)]:min-h-0 md:[@media(max-height:820px)]:justify-start md:[@media(max-height:820px)]:pb-16">
			<div class="reveal w-full max-w-[40rem] shrink-0 md:max-w-[min(36rem,38vw)] md:pt-16">
				<h1 class="type-display text-[clamp(3.25rem,14vw,9.5rem)] text-[color:var(--ink)] md:text-[clamp(3.5rem,7.5vw,8rem)]" style="line-height:0.98">
					<?php echo esc_html( get_bloginfo( 'name' ) ); ?>
				</h1>
				<p class="mt-5 hidden max-w-[32rem] text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:mt-7 md:block md:text-[1.05rem]">
					<?php echo lisay_love_accent( (string) $hero['lead'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
				</p>
				<div class="mt-2.5 max-w-[32rem] md:mt-3">
					<p class="type-body-caps text-[color:var(--ink-soft)]"><?php echo esc_html( (string) $hero['lead_extra'] ); ?></p>
				</div>
				<div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-8">
					<a class="ripple-rect ripple-rect--on-dark type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white sm:w-auto" href="<?php echo esc_url( $cta_url ); ?>">
						<span class="relative z-[1]"><?php echo esc_html( (string) $hero['cta']['label'] ); ?></span>
					</a>
					<a class="ripple-rect type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)] sm:w-auto" href="<?php echo esc_url( (string) $hero['secondary']['href'] ); ?>">
						<span class="relative z-[1]"><?php echo esc_html( (string) $hero['secondary']['label'] ); ?></span>
					</a>
				</div>
			</div>

			<blockquote class="reveal-delay mt-[4.5rem] hidden max-w-[28rem] shrink-0 border-l border-[color:var(--ink)]/25 pl-5 md:mt-24 md:mb-6 md:block md:max-w-[30rem] md:self-start">
				<p class="type-lead text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
					«<?php echo esc_html( (string) $hero['quote'] ); ?>»
				</p>
			</blockquote>
		</div>

		<div class="mx-auto max-w-[1680px] px-5 pb-16 pt-6 md:hidden">
			<blockquote class="reveal-delay max-w-[28rem] border-l border-[color:var(--ink)]/25 pl-5">
				<p class="type-lead text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)]">
					«<?php echo esc_html( (string) $hero['quote'] ); ?>»
				</p>
			</blockquote>
		</div>
	</div>
</section>