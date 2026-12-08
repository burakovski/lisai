<?php
/**
 * Future directions teaser.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$future = lisay_home_content()['future'];
?>
<section class="border-y border-[color:var(--line)] bg-[color:var(--paper-soft)]">
	<div class="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
		<div class="max-w-3xl">
			<?php lisay_section_eyebrow( (string) $future['title'] ); ?>
			<p class="type-lead mt-10 text-[clamp(1.35rem,2.4vw,2rem)] text-[color:var(--ink)]">
				<?php echo esc_html( (string) $future['text'] ); ?>
			</p>
		</div>
	</div>
</section>