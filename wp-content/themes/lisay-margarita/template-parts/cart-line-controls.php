<?php
/**
 * Cart line quantity + remove.
 *
 * @package Lisay_Margarita
 */

defined( 'ABSPATH' ) || exit;

$key = $args['cart_item_key'] ?? '';
$qty = (int) ( $args['qty'] ?? 1 );
$class = $args['class'] ?? '';

if ( ! is_string( $key ) || $key === '' ) {
	return;
}

$remove_url = wc_get_cart_remove_url( $key );
?>
<div class="<?php echo esc_attr( $class ); ?>">
	<div class="type-nav inline-flex items-stretch border border-[color:var(--accent)] bg-transparent text-[color:var(--ink)]" role="group" aria-label="<?php esc_attr_e( 'Количество', 'lisay-margarita' ); ?>">
		<button type="button" class="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]" data-lisay-qty-minus="<?php echo esc_attr( $key ); ?>" aria-label="<?php esc_attr_e( 'Уменьшить', 'lisay-margarita' ); ?>">−</button>
		<span class="flex min-w-[2.5rem] flex-1 items-center justify-center tabular-nums" data-lisay-qty-label="<?php echo esc_attr( $key ); ?>"><?php echo esc_html( (string) $qty ); ?></span>
		<button type="button" class="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]" data-lisay-qty-plus="<?php echo esc_attr( $key ); ?>" aria-label="<?php esc_attr_e( 'Увеличить', 'lisay-margarita' ); ?>">+</button>
	</div>
	<a href="<?php echo esc_url( $remove_url ); ?>" class="grid size-[calc(1.25em+1.75rem)] shrink-0 place-items-center border border-[color:var(--line)] text-[color:var(--ink)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]" aria-label="<?php esc_attr_e( 'Убрать из корзины', 'lisay-margarita' ); ?>">
		<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7h12Z"/><path d="M10 11v6M14 11v6"/></svg>
	</a>
</div>