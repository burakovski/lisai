<?php
/**
 * Oracle product section.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$oracle = lisay_home_content()['oracle'];
$shop   = lisay_shop_url();
?>
<section
	id="oracle"
	class="relative flex min-h-[100svh] items-center overflow-hidden text-white"
	style="background:radial-gradient(ellipse 80% 65% at 78% 48%, #EACFD6 0%, #C99A9E 42%, #A77479 100%)"
>
	<div class="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_82%_50%,rgba(234,207,214,0.35),transparent_42%)]" aria-hidden="true"></div>
	<?php
	lisay_animated_smoke(
		array(
			'tone'     => 'rose',
			'class'    => 'z-0 scale-[1.05] origin-right',
			'focus_x'  => 0.72,
			'focus_y'  => 0.48,
			'density'  => 1.15,
			'scale'    => 1.33,
			'turbulence' => 0.5,
			'smoke_opacity' => 1.55,
			'speed'    => 0.7,
		)
	);
	?>

	<div class="relative z-[1] mx-auto w-full max-w-[1680px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
		<div class="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
			<div class="max-w-xl">
				<?php lisay_section_eyebrow( 'Продукт', array( 'tone' => 'on-dark' ) ); ?>
				<h2 class="type-display mt-8 text-[clamp(4rem,10vw,8.5rem)]"><?php echo esc_html( (string) $oracle['title'] ); ?></h2>
				<p class="type-body-caps mt-6 max-w-md text-white/70"><?php echo esc_html( (string) $oracle['subtitle'] ); ?></p>
				<a class="ripple-rect ripple-rect--outline-paper type-nav mt-10 inline-flex w-full items-center justify-center border border-white bg-white px-7 py-3.5 text-[color:var(--ink)] md:w-auto" href="<?php echo esc_url( $shop ); ?>">
					<span class="relative z-[1]"><?php echo esc_html( (string) $oracle['cta']['label'] ); ?></span>
				</a>
			</div>

			<div class="relative z-[2] w-full min-w-0">
				<div class="flex w-full flex-col gap-5 md:gap-6 lg:pl-4">
					<?php
					foreach ( $oracle['items'] as $i => $item ) :
						$offset = $i === 1 ? 'lg:translate-x-[8%]' : ( $i === 2 ? 'lg:translate-x-[4%]' : '' );
						?>
						<div class="relative isolate min-h-[200px] w-full overflow-hidden border border-white/20 bg-[#A77479] p-8 md:min-h-[220px] md:p-10 lg:min-h-[240px] <?php echo esc_attr( $offset ); ?>">
							<div class="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full border border-white/10" aria-hidden="true"></div>
							<p class="type-title text-[clamp(2rem,3.5vw,2.75rem)] text-white/95"><?php echo esc_html( (string) $item['label'] ); ?></p>
							<p class="type-body-caps mt-7 max-w-[22rem] text-white/55"><?php echo esc_html( (string) $item['text'] ); ?></p>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</div>
	</div>
</section>