<?php
/**
 * Template for Contacts page (slug: contacts).
 *
 * @package Lisay_Margarita
 */

get_header();

$cards = lisay_contacts_cards();
?>
<section
	class="relative flex min-h-[100svh] items-center overflow-hidden text-white"
	style="background:radial-gradient(ellipse 70% 48% at 50% 92%, #EACFD6 0%, #C99A9E 36%, #A77479 72%)"
>
	<div
		class="pointer-events-none absolute inset-x-0 bottom-0 top-[25%] z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)]"
		aria-hidden="true"
	>
		<?php
		lisay_animated_smoke(
			array(
				'class'    => 'z-0 scale-[1.15]',
				'focus_x'  => 0.5,
				'focus_y'  => 0.42,
				'density'  => 1.15,
				'scale'    => 1.33,
				'turbulence' => 0.5,
				'smoke_opacity' => 1.55,
				'speed'    => 0.7,
			)
		);
		?>
	</div>
	<div class="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_55%_40%_at_50%_95%,rgba(234,207,214,0.35),transparent_55%)]" aria-hidden="true"></div>

	<div class="relative z-[1] mx-auto w-full max-w-[1680px] px-5 pb-20 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
		<h1 class="type-title text-center text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] text-white">
			<?php esc_html_e( 'Связаться с Маргаритой', 'lisay-margarita' ); ?>
		</h1>

		<div class="relative z-[2] mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] md:gap-5 lg:gap-6">
			<?php foreach ( $cards as $card ) : ?>
				<article class="relative flex min-h-[280px] flex-col border border-white/20 bg-[#A77479] p-7 md:min-h-[340px] md:p-8 lg:p-10">
					<h2 class="type-title text-balance text-[clamp(1.75rem,3vw,2.35rem)] text-white">
						<?php echo esc_html( $card['title'] ); ?>
					</h2>
					<p class="type-body-caps mt-7 max-w-[22rem] flex-1 text-white/55">
						<?php echo esc_html( $card['text'] ); ?>
					</p>
					<button
						type="button"
						class="ripple-rect ripple-rect--outline-paper type-nav mt-8 inline-flex w-full items-center justify-center border border-white bg-white px-6 py-3.5 text-[color:var(--ink)] sm:w-auto"
						data-lisay-contact-open="<?php echo esc_attr( $card['variant'] ); ?>"
					>
						<span class="relative z-[1] whitespace-nowrap"><?php echo esc_html( $card['cta']['label'] ); ?></span>
					</button>
				</article>
			<?php endforeach; ?>
		</div>
	</div>
</section>
<?php
get_template_part( 'template-parts/contact', 'feedback-modal' );
get_footer();