<?php
/**
 * FAQ accordion.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$faq = lisay_home_content()['faq'];
?>
<section id="faq" class="scroll-mt-24 bg-white">
	<div class="mx-auto max-w-[900px] px-5 py-24 md:px-10 md:py-28">
		<h2 class="type-title text-[clamp(2.5rem,5vw,4.5rem)] text-[color:var(--ink)]"><?php esc_html_e( 'Вопросы', 'lisay-margarita' ); ?></h2>
		<div class="lisay-faq mt-10 divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]" data-lisay-faq>
			<?php foreach ( $faq as $i => $item ) : ?>
				<div class="lisay-faq-item">
					<button
						type="button"
						class="flex w-full items-center justify-between gap-6 py-6 text-left transition hover:opacity-70"
						aria-expanded="false"
						data-lisay-faq-trigger
						id="faq-trigger-<?php echo esc_attr( (string) $i ); ?>"
						aria-controls="faq-panel-<?php echo esc_attr( (string) $i ); ?>"
					>
						<span class="type-lead max-w-[40rem] text-[clamp(1.1rem,1.6vw,1.35rem)] text-[color:var(--ink)]">
							<?php echo lisay_love_accent( (string) $item['q'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						</span>
						<?php echo lisay_icon_guidance_heart(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
					</button>
					<div id="faq-panel-<?php echo esc_attr( (string) $i ); ?>" class="lisay-faq-panel grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out" role="region" aria-labelledby="faq-trigger-<?php echo esc_attr( (string) $i ); ?>">
						<div class="overflow-hidden">
							<p class="w-full pb-6 text-base leading-relaxed text-[color:var(--muted)]">
								<?php echo lisay_love_accent( (string) $item['a'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</p>
						</div>
					</div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>