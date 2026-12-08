<?php
/**
 * Front page (B1 shell).
 *
 * @package Lisay_Margarita
 */

get_header();
?>
<main class="mx-auto max-w-[1680px] px-5 pb-16 pt-10 md:px-10 md:pb-24 lg:px-14">
	<section class="max-w-3xl">
		<p class="type-eyebrow text-[color:var(--muted)]"><?php bloginfo( 'description' ); ?></p>
		<h1 class="type-title mt-4 text-[clamp(2.5rem,6vw,4.5rem)] text-[color:var(--ink)]">
			<?php esc_html_e( 'Мои творения', 'lisay-margarita' ); ?>
		</h1>
		<p class="type-lead mt-6 text-[clamp(1.05rem,1.6vw,1.25rem)] text-[color:var(--ink-soft)]">
			<?php esc_html_e( 'Каркас главной страницы на WordPress. Полный перенос секций с Next — в следующих итерациях B1/B3.', 'lisay-margarita' ); ?>
		</p>
		<a
			href="<?php echo esc_url( lisay_shop_url() ); ?>"
			class="type-nav mt-8 inline-flex items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white"
		>
			<?php esc_html_e( 'В каталог', 'lisay-margarita' ); ?>
		</a>
	</section>
</main>
<?php
get_footer();