<?php
/**
 * Cookie consent banner.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$cookies_url = lisay_page_url( 'cookies', '/cookies/' );
?>
<div
	id="lisay-cookie-consent"
	class="pointer-events-auto fixed inset-x-0 bottom-0 z-[60] hidden w-full border border-[color:var(--ink)] bg-[color:var(--paper)] p-5 md:inset-x-auto md:bottom-5 md:right-5 md:w-max md:max-w-[calc(100vw-2.5rem)]"
	role="dialog"
	aria-labelledby="cookie-consent-title"
	aria-describedby="cookie-consent-text"
	data-lisay-cookie-consent
	hidden
>
	<div class="md:w-0 md:min-w-full">
		<div class="flex items-baseline justify-between gap-4">
			<p id="cookie-consent-title" class="type-eyebrow !leading-[1.25] text-[color:var(--ink)]">
				<?php esc_html_e( 'Этот сайт использует cookie', 'lisay-margarita' ); ?>
			</p>
			<a class="shrink-0 text-[0.95rem] leading-relaxed text-[color:var(--accent)] underline-offset-2 transition hover:underline md:text-[1.05rem]" href="<?php echo esc_url( $cookies_url ); ?>">
				<?php esc_html_e( 'Подробнее', 'lisay-margarita' ); ?>
			</a>
		</div>
		<p id="cookie-consent-text" class="mt-3 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
			<?php esc_html_e( 'Cookie помогают сайту работать лучше и делать ваше пребывание здесь комфортнее. Мы также используем Яндекс.Метрику для анализа посещаемости.', 'lisay-margarita' ); ?>
		</p>
	</div>
	<div class="mt-5 grid grid-cols-1 gap-3 md:inline-grid md:w-max md:grid-cols-2">
		<button type="button" class="ripple-rect type-nav inline-flex w-full items-center justify-center whitespace-nowrap border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]" data-lisay-cookie-choice="all">
			<span class="relative z-[1]"><?php esc_html_e( 'Принять все', 'lisay-margarita' ); ?></span>
		</button>
		<button type="button" class="ripple-rect type-nav inline-flex w-full items-center justify-center whitespace-nowrap border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]" data-lisay-cookie-choice="necessary">
			<span class="relative z-[1]"><?php esc_html_e( 'Только необходимые', 'lisay-margarita' ); ?></span>
		</button>
	</div>
</div>