<?php
/**
 * Thank you — Next success screen (Woo order).
 *
 * @package Lisay_Margarita
 * @version 8.1.0
 */

defined( 'ABSPATH' ) || exit;
?>

<div class="lisay-checkout-success mx-auto flex min-h-[calc(100svh-5.25rem)] w-full max-w-lg flex-col justify-center text-center">
	<?php if ( $order ) : ?>
		<img src="<?php echo esc_url( lisay_public_url( 'icons/order-success.svg' ) ); ?>" alt="" width="120" height="225" class="mx-auto h-36 w-auto md:h-44" />
		<h1 class="type-title mt-8 text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.15] text-[color:var(--ink)]">
			<?php esc_html_e( 'Заказ успешно оформлен', 'lisay-margarita' ); ?>
		</h1>
		<p class="mt-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
			<?php esc_html_e( 'Пусть то, что вы выбрали, станет ещё одним шагом навстречу себе.', 'lisay-margarita' ); ?>
		</p>

		<dl class="mt-10 grid w-full gap-5 border-y border-[color:var(--line)] py-8 text-left sm:grid-cols-2">
			<div>
				<dt class="text-sm text-[color:var(--muted)]"><?php esc_html_e( 'Номер заказа', 'lisay-margarita' ); ?></dt>
				<dd class="mt-1 text-[1.05rem] font-medium tabular-nums text-[color:var(--ink)]">№ <?php echo esc_html( $order->get_order_number() ); ?></dd>
			</div>
			<div>
				<dt class="text-sm text-[color:var(--muted)]"><?php esc_html_e( 'Дата', 'lisay-margarita' ); ?></dt>
				<dd class="mt-1 text-[1.05rem] font-medium text-[color:var(--ink)]"><?php echo esc_html( wc_format_datetime( $order->get_date_created() ) ); ?></dd>
			</div>
			<div>
				<dt class="text-sm text-[color:var(--muted)]"><?php esc_html_e( 'Способ оплаты', 'lisay-margarita' ); ?></dt>
				<dd class="mt-1 text-[1.05rem] font-medium text-[color:var(--ink)]"><?php echo wp_kses_post( $order->get_payment_method_title() ); ?></dd>
			</div>
			<div>
				<dt class="text-sm text-[color:var(--muted)]"><?php esc_html_e( 'Итого', 'lisay-margarita' ); ?></dt>
				<dd class="mt-1 text-[1.05rem] font-medium tabular-nums text-[color:var(--ink)]"><?php echo wp_kses_post( $order->get_formatted_order_total() ); ?></dd>
			</div>
			<?php if ( $order->has_shipping_address() ) : ?>
				<div class="col-span-full min-w-0">
					<dt class="text-sm text-[color:var(--muted)]"><?php esc_html_e( 'Адрес', 'lisay-margarita' ); ?></dt>
					<dd class="mt-1 w-full break-words text-[1.05rem] font-medium text-[color:var(--ink)]"><?php echo wp_kses_post( $order->get_formatted_shipping_address() ); ?></dd>
				</div>
			<?php endif; ?>
			<?php if ( $order->get_customer_note() ) : ?>
				<div class="col-span-full min-w-0">
					<dt class="text-sm text-[color:var(--muted)]"><?php esc_html_e( 'Комментарий к заказу', 'lisay-margarita' ); ?></dt>
					<dd class="mt-1 w-full whitespace-pre-line break-words text-[1.05rem] font-medium text-[color:var(--ink)]"><?php echo esc_html( $order->get_customer_note() ); ?></dd>
				</div>
			<?php endif; ?>
		</dl>

		<div class="mt-10 text-left">
			<h2 class="type-title text-[clamp(1.35rem,3vw,1.75rem)] text-[color:var(--ink)]"><?php esc_html_e( 'Что дальше?', 'lisay-margarita' ); ?></h2>
			<ul class="mt-6 space-y-6">
				<li>
					<p class="font-medium text-[color:var(--ink)]"><?php esc_html_e( 'Подтверждение заказа', 'lisay-margarita' ); ?></p>
					<p class="mt-1.5 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
						<?php esc_html_e( 'Информация о заказе отправлена на', 'lisay-margarita' ); ?>
						<span class="break-all text-[color:var(--accent)]"><?php echo esc_html( $order->get_billing_email() ); ?></span>.
					</p>
				</li>
				<li>
					<p class="font-medium text-[color:var(--ink)]"><?php esc_html_e( 'Подготовка к отправке', 'lisay-margarita' ); ?></p>
					<p class="mt-1.5 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
						<?php esc_html_e( 'Мы подготовим ваш заказ и сообщим по e-mail, когда он будет передан в доставку.', 'lisay-margarita' ); ?>
					</p>
				</li>
			</ul>
		</div>

		<div class="mt-10 flex w-full flex-col gap-3 sm:flex-row">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="ripple-rect type-nav inline-flex w-full flex-1 items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]">
				<span class="relative z-[1] whitespace-nowrap"><?php esc_html_e( 'На главную', 'lisay-margarita' ); ?></span>
			</a>
		</div>

		<?php do_action( 'woocommerce_thankyou_' . $order->get_payment_method(), $order->get_id() ); ?>
	<?php else : ?>
		<p class="text-[color:var(--ink-soft)]"><?php esc_html_e( 'Спасибо. Ваш заказ принят.', 'lisay-margarita' ); ?></p>
	<?php endif; ?>
</div>