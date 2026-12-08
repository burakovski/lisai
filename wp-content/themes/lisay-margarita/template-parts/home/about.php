<?php
/**
 * About + philosophy + mission.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

$c          = lisay_home_content();
$about      = $c['about'];
$philosophy = $c['philosophy'];
$img        = lisay_public_url( 'images/margarita-v2.avif' );

/** @var list<string> $mission_paths */
$mission_paths = array(
	'images/mission/joakim-nadell-K67sBVqLLuw-unsplash.avif',
	'images/mission/alessio-soggetti-9eCDeoD9xLE-unsplash.avif',
	'images/mission/annie-spratt-4SWtLNxXmK0-unsplash.avif',
	'images/mission/chloe-OVQ2KD9fk1s-unsplash.avif',
	'images/mission/resource-database-DKCUXs7HxOk-unsplash.avif',
	'images/mission/vasi-yQ6rHNE7GY0-unsplash.avif',
);
$mission_urls = array_map(
	static fn ( string $path ): string => lisay_public_url( $path ),
	$mission_paths
);
?>
<section id="<?php echo esc_attr( (string) $about['id'] ); ?>" class="relative scroll-mt-24 bg-white">
	<div class="relative flex min-h-[100svh] items-center bg-white">
		<div class="mx-auto w-full max-w-[1680px] px-5 py-24 md:px-10 lg:px-14">
			<div class="flex flex-col gap-6 md:gap-8">
				<?php foreach ( $philosophy['paragraphs'] as $paragraph ) : ?>
					<p class="type-lead max-w-none text-center text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.15] text-[color:var(--ink)]">
						<?php echo esc_html( (string) $paragraph ); ?>
						<?php echo lisay_love_accent( (string) $philosophy['accent'] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>.
					</p>
				<?php endforeach; ?>
			</div>
		</div>
	</div>

	<div class="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
		<div class="grid gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:gap-14 xl:gap-20">
			<div class="grid min-w-0 grid-cols-1 md:grid-cols-[48px_minmax(0,1fr)] md:gap-6 lg:gap-8">
				<div class="hidden md:flex md:self-stretch md:items-end md:border-r md:border-[color:var(--ink)] md:pr-3">
					<p class="type-eyebrow whitespace-nowrap text-[color:var(--ink)]" style="writing-mode:vertical-rl;transform:rotate(180deg)">
						<?php echo esc_html( (string) $about['vertical_label'] ); ?>
					</p>
				</div>
				<div class="min-w-0 max-w-[42rem] md:pt-2">
					<div class="mb-6 md:hidden">
						<?php lisay_section_eyebrow( (string) $about['vertical_label'] ); ?>
					</div>
					<h2 class="type-title text-[clamp(3rem,6vw,5rem)] text-[color:var(--accent)]"><?php echo esc_html( (string) $about['title'] ); ?></h2>
					<div class="mt-10 md:mt-12">
						<?php foreach ( $about['paragraphs'] as $paragraph ) : ?>
							<p class="type-lead mb-4 text-[clamp(1.05rem,1.4vw,1.35rem)] text-[color:var(--ink-soft)] last:mb-0 md:mb-5" style="text-indent:2.7em">
								<?php echo esc_html( (string) $paragraph ); ?>
							</p>
						<?php endforeach; ?>
					</div>
				</div>
			</div>
			<div class="relative min-w-0 self-start">
				<div class="md:sticky md:top-28">
					<div data-lisay-expand-image class="w-full max-w-[440px] md:ml-auto">
						<div class="relative aspect-[3/4] w-full">
							<div data-lisay-expand-frame class="absolute inset-y-0 left-0 overflow-hidden bg-[color:var(--accent)] will-change-[width]" style="width:0%">
								<div data-lisay-expand-photo class="absolute inset-0 will-change-[opacity]" style="opacity:0">
									<img src="<?php echo esc_url( $img ); ?>" alt="<?php esc_attr_e( 'Маргарита Лисай', 'lisay-margarita' ); ?>" class="absolute inset-0 h-full w-full object-cover object-[50%_22%]" loading="lazy" decoding="async" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="border-t border-[color:var(--line)] bg-white">
		<div class="mx-auto max-w-[1680px] px-5 py-20 md:px-10 md:py-28 lg:px-14 lg:py-32">
			<div
				class="relative"
				data-lisay-mission
				data-photos="<?php echo esc_attr( wp_json_encode( $mission_urls ) ); ?>"
			>
				<div class="mb-10 md:absolute md:right-0 md:top-0 md:z-[2] md:mb-0">
					<?php lisay_section_eyebrow( (string) $about['mission_title'] ); ?>
				</div>

				<h3
					data-lisay-mission-title
					class="type-display relative z-[2] grid w-full max-w-none grid-cols-[1fr_auto_1fr] items-baseline gap-y-[0.02em] text-[clamp(2.75rem,12vw,7.5rem)] text-[color:var(--ink)] md:max-w-[18ch] md:grid-cols-1 md:pt-10 md:text-[clamp(2.75rem,9vw,7.5rem)]"
				>
					<span class="col-span-3 justify-self-start md:col-span-1">сделать</span>
					<span class="col-span-3 mt-[-0.06em] justify-self-center md:col-span-1 md:justify-self-start md:pl-[12%]">выбор</span>
					<span class="col-span-3 mt-[-0.06em] justify-self-end uppercase italic font-semibold tracking-[-0.02em] text-[color:var(--accent)] md:col-span-1 md:justify-self-start md:pl-[26%]">в любовь</span>
				</h3>

				<div data-lisay-mission-stack class="relative z-0 mt-8 aspect-[3/4] w-full max-w-[440px] overflow-hidden bg-[color:var(--ink)] md:hidden">
					<img src="<?php echo esc_url( $mission_urls[0] ); ?>" alt="" class="absolute inset-0 h-full w-full object-cover object-center grayscale transition-opacity duration-150 opacity-100" decoding="async" />
				</div>

				<div class="mt-10 grid items-start gap-10 md:mt-0 md:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] md:gap-10 lg:gap-14">
					<div class="relative z-0 hidden md:block md:-mt-[2.25rem] lg:-mt-[2.75rem]">
						<div data-lisay-mission-stack class="relative aspect-[3/4] w-full max-w-[340px] overflow-hidden bg-[color:var(--ink)]">
							<img src="<?php echo esc_url( $mission_urls[0] ); ?>" alt="" class="absolute inset-0 h-full w-full object-cover object-center grayscale transition-opacity duration-150 opacity-100" decoding="async" />
						</div>
					</div>

					<div class="relative z-[1] max-w-md self-end md:ml-auto md:max-w-[28rem]">
						<?php foreach ( $about['mission'] as $paragraph ) : ?>
							<p class="type-body-caps mb-5 text-[color:var(--ink-soft)] last:mb-0" style="text-indent:2.7em">
								<?php echo lisay_love_accent( (string) $paragraph ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
							</p>
						<?php endforeach; ?>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>