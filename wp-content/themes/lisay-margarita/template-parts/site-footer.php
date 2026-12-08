<?php
/**
 * Site footer (B1).
 *
 * @package Lisay_Margarita
 */

$email     = lisay_theme_mod( 'lisay_contact_email', 'hello@marharytalisai.org' );
$unp       = lisay_theme_mod( 'lisay_legal_unp', '591447680' );
$telegram  = lisay_theme_mod( 'lisay_telegram_url', 'https://t.me/lisai_marharyta' );
$instagram = lisay_theme_mod( 'lisay_instagram_url', 'https://www.instagram.com/marharyta_lisai/' );
$legal_name = lisay_theme_mod( 'lisay_legal_name', 'Лисай Маргарита' );

$doc_links = array(
	array( lisay_page_url( 'privacy', '/privacy/' ), __( 'Политика конфиденциальности', 'lisay-margarita' ) ),
	array( lisay_page_url( 'offer', '/offer/' ), __( 'Публичная оферта', 'lisay-margarita' ) ),
	array( lisay_page_url( 'returns', '/returns/' ), __( 'Возврат и обмен', 'lisay-margarita' ) ),
	array( lisay_page_url( 'delivery', '/delivery/' ), __( 'Доставка и оплата', 'lisay-margarita' ) ),
	array( lisay_page_url( 'cookies', '/cookies/' ), __( 'Положение о cookie', 'lisay-margarita' ) ),
);
?>
<footer id="site-footer" class="border-t border-[color:var(--line)] bg-white">
	<div class="mx-auto max-w-[1680px] px-5 py-16 md:px-10 md:py-20 lg:px-14 lg:py-24">
		<div class="max-w-4xl">
			<h2 class="type-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.92] text-[color:var(--ink)]">
				<?php esc_html_e( 'Вернись к источнику любви', 'lisay-margarita' ); ?>
			</h2>
			<a
				href="<?php echo esc_url( lisay_shop_url() ); ?>"
				class="type-nav mt-10 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-8 py-4 text-white md:w-auto"
			>
				<?php esc_html_e( 'Познакомиться с Оракулом', 'lisay-margarita' ); ?>
			</a>
		</div>

		<nav class="mt-16 grid gap-12 border-t border-[color:var(--ink)]/15 pt-12 sm:grid-cols-2 lg:grid-cols-4" aria-label="<?php esc_attr_e( 'Подвал', 'lisay-margarita' ); ?>">
			<div>
				<p class="type-eyebrow text-[color:var(--ink)]"><?php esc_html_e( 'Навигация', 'lisay-margarita' ); ?></p>
				<ul class="type-nav mt-5 space-y-3 text-[color:var(--ink-soft)]">
					<li><a class="transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Главная', 'lisay-margarita' ); ?></a></li>
					<li><a class="transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( lisay_shop_url() ); ?>"><?php esc_html_e( 'Оракул', 'lisay-margarita' ); ?></a></li>
					<li><a class="transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( lisay_blog_url() ); ?>"><?php esc_html_e( 'Блог', 'lisay-margarita' ); ?></a></li>
				</ul>
			</div>
			<div>
				<p class="type-eyebrow text-[color:var(--ink)]"><?php esc_html_e( 'Информация', 'lisay-margarita' ); ?></p>
				<ul class="type-nav mt-5 space-y-3 text-[color:var(--ink-soft)]">
					<li><a class="transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( lisay_page_url( 'delivery', '/delivery/' ) ); ?>"><?php esc_html_e( 'Доставка и оплата', 'lisay-margarita' ); ?></a></li>
					<li><a class="transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( lisay_page_url( 'contacts', '/contacts/' ) ); ?>"><?php esc_html_e( 'Контакты', 'lisay-margarita' ); ?></a></li>
				</ul>
			</div>
			<div>
				<p class="type-eyebrow text-[color:var(--ink)]"><?php esc_html_e( 'Связаться', 'lisay-margarita' ); ?></p>
				<ul class="type-nav mt-5 space-y-3 text-[color:var(--ink-soft)]">
					<li><a class="transition hover:text-[color:var(--ink)]" href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_html( $email ); ?></a></li>
					<li><?php printf( esc_html__( 'УНП: %s', 'lisay-margarita' ), esc_html( $unp ) ); ?></li>
				</ul>
				<div class="mt-5 flex gap-3">
					<?php if ( $instagram ) : ?>
						<a href="<?php echo esc_url( $instagram ); ?>" target="_blank" rel="noreferrer" class="grid h-11 w-11 place-items-center border border-[color:var(--ink)] transition hover:bg-[color:var(--ink)] hover:text-white" aria-label="Instagram">IG</a>
					<?php endif; ?>
					<?php if ( $telegram ) : ?>
						<a href="<?php echo esc_url( $telegram ); ?>" target="_blank" rel="noreferrer" class="grid h-11 w-11 place-items-center border border-[color:var(--ink)] transition hover:bg-[color:var(--ink)] hover:text-white" aria-label="Telegram">TG</a>
					<?php endif; ?>
				</div>
			</div>
			<div>
				<p class="type-eyebrow text-[color:var(--ink)]"><?php esc_html_e( 'Документы', 'lisay-margarita' ); ?></p>
				<ul class="type-nav mt-5 space-y-3 text-[color:var(--ink-soft)]">
					<?php foreach ( $doc_links as $link ) : ?>
						<li><a class="transition hover:text-[color:var(--ink)]" href="<?php echo esc_url( $link[0] ); ?>"><?php echo esc_html( $link[1] ); ?></a></li>
					<?php endforeach; ?>
				</ul>
			</div>
		</nav>

		<div class="type-nav mt-12 border-t border-[color:var(--line)] pt-8 text-[color:var(--muted)]">
			<p>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( $legal_name ); ?></p>
			<p class="mt-2 text-sm normal-case tracking-normal"><?php esc_html_e( 'WebPay · Visa · Mastercard · БЕЛКАРТ', 'lisay-margarita' ); ?></p>
		</div>
	</div>
</footer>