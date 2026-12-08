<?php
/**
 * How oracle works.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$how = lisay_home_content()['how'];
?>
<section class="bg-white">
	<div class="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
		<?php lisay_section_eyebrow( 'Практика' ); ?>
		<div class="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 xl:gap-28">
			<h2 class="type-title max-w-[14rem] text-[clamp(3rem,6vw,5.5rem)] text-[color:var(--ink)] md:max-w-[18rem]">
				<?php echo esc_html( (string) $how['title'] ); ?>
			</h2>
			<div>
				<?php foreach ( $how['paragraphs'] as $i => $paragraph ) : ?>
					<p class="type-lead border-b border-[color:var(--line)] py-6 text-[clamp(1.1rem,1.5vw,1.4rem)] text-[color:var(--ink-soft)] first:pt-0 last:border-b-0 last:pb-0 md:py-7">
						<span class="type-eyebrow mb-3 block text-[color:var(--muted)]"><?php echo esc_html( str_pad( (string) ( $i + 1 ), 2, '0', STR_PAD_LEFT ) ); ?></span>
						<?php echo lisay_love_accent( (string) $paragraph ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					</p>
				<?php endforeach; ?>
			</div>
		</div>
	</div>
</section>