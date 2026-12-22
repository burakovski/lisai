<?php
/**
 * Cart & checkout parity with Next mock.
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

remove_action( 'woocommerce_before_checkout_form', 'woocommerce_checkout_coupon_form', 10 );

add_filter( 'woocommerce_enable_order_notes_field', '__return_false' );

add_filter(
	'woocommerce_order_button_text',
	static function (): string {
		return __( 'Подтвердить заказ', 'lisay-margarita' );
	}
);

add_filter(
	'woocommerce_order_button_html',
	static function ( string $html ): string {
		return str_replace(
			'button alt',
			'ripple-rect ripple-rect--on-dark type-nav w-full border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white',
			$html
		);
	}
);
remove_action( 'woocommerce_cart_collaterals', 'woocommerce_cross_sell_display' );
remove_action( 'woocommerce_cart_collaterals', 'woocommerce_cart_totals', 10 );
remove_action( 'woocommerce_thankyou', 'woocommerce_order_details_table', 10 );

add_filter(
	'woocommerce_checkout_fields',
	static function ( array $fields ): array {
		$labels = array(
			'billing_first_name' => __( 'Имя', 'lisay-margarita' ),
			'billing_last_name'  => __( 'Фамилия', 'lisay-margarita' ),
			'billing_phone'      => __( 'Телефон', 'lisay-margarita' ),
			'billing_email'      => __( 'E-mail', 'lisay-margarita' ),
			'billing_country'    => __( 'Страна', 'lisay-margarita' ),
			'billing_city'       => __( 'Город / населённый пункт', 'lisay-margarita' ),
			'billing_postcode'   => __( 'Индекс', 'lisay-margarita' ),
			'billing_state'      => __( 'Область / регион', 'lisay-margarita' ),
			'billing_address_1'  => __( 'Улица, дом', 'lisay-margarita' ),
			'billing_address_2'  => __( 'Кв. / офис', 'lisay-margarita' ),
		);
		foreach ( $labels as $key => $label ) {
			if ( isset( $fields['billing'][ $key ] ) ) {
				$fields['billing'][ $key ]['label'] = $label;
			}
		}
		if ( isset( $fields['order']['order_comments'] ) ) {
			$fields['order']['order_comments']['label']       = __( 'Комментарий к заказу', 'lisay-margarita' );
			$fields['order']['order_comments']['placeholder'] = '';
			$fields['order']['order_comments']['priority']    = 100;
			$fields['order']['order_comments']['class']       = array( 'form-row-wide', 'lisay-order-comment' );
		}
		$priorities = array(
			'billing_first_name' => 10,
			'billing_last_name'  => 20,
			'billing_phone'      => 30,
			'billing_email'      => 40,
			'billing_country'    => 50,
			'billing_city'       => 60,
			'billing_postcode'   => 70,
			'billing_state'      => 80,
			'billing_address_1'  => 90,
			'billing_address_2'  => 95,
		);
		foreach ( $priorities as $key => $priority ) {
			if ( isset( $fields['billing'][ $key ] ) ) {
				$fields['billing'][ $key ]['priority']    = $priority;
				$fields['billing'][ $key ]['class']       = array( 'form-row', 'lisay-field-row' );
				$fields['billing'][ $key ]['label_class'] = array( 'lisay-field-label' );
				$fields['billing'][ $key ]['input_class']  = array( 'lisay-field-input' );
			}
		}
		if ( isset( $fields['billing']['billing_address_2'] ) ) {
			$fields['billing']['billing_address_2']['required'] = false;
		}
		unset( $fields['shipping'] );

		if ( function_exists( 'WC' ) && WC()->cart && ! WC()->cart->needs_shipping() ) {
			foreach ( array( 'billing_country', 'billing_city', 'billing_postcode', 'billing_state', 'billing_address_1', 'billing_address_2' ) as $key ) {
				unset( $fields['billing'][ $key ] );
			}
		}

		return $fields;
	}
);

add_filter(
	'woocommerce_form_field',
	static function ( string $field, string $key, array $args, $value ): string {
		if ( str_contains( $field, 'lisay-field-input' ) ) {
			$field = str_replace( 'woocommerce-input-wrapper', 'lisay-input-wrap', $field );
		}
		if ( $key === 'order_comments' ) {
			$field = preg_replace( '/<textarea\b/', '<textarea rows="3" class="lisay-field-input resize-y"', $field, 1 ) ?? $field;
		}
		return $field;
	},
	10,
	4
);

/**
 * Cart total weight in kg.
 */
function lisay_cart_weight_kg(): float {
	if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
		return 0.0;
	}
	$w = WC()->cart->get_cart_contents_weight();
	return is_numeric( $w ) ? (float) $w : 0.0;
}

function lisay_format_weight_kg( float $kg ): string {
	if ( $kg <= 0 ) {
		return '—';
	}
	return number_format( $kg, 2, ',', ' ' ) . ' ' . __( 'кг', 'lisay-margarita' );
}

/**
 * Russian item count label.
 */
function lisay_items_count_label( int $count ): string {
	if ( $count === 1 ) {
		return '1 товар';
	}
	if ( $count >= 2 && $count <= 4 ) {
		return $count . ' товара';
	}
	return $count . ' товаров';
}

add_filter(
	'woocommerce_breadcrumb_defaults',
	static function ( array $defaults ): array {
		$defaults['home'] = __( 'Главная', 'lisay-margarita' );
		return $defaults;
	}
);

/**
 * BY regions list (parity with Next BY_REGIONS).
 *
 * @return list<string>
 */
function lisay_by_regions(): array {
	return array(
		'г. Минск',
		'Брестская область',
		'Витебская область',
		'Гомельская область',
		'Гродненская область',
		'Минская область',
		'Могилёвская область',
	);
}

/**
 * @param string $value City.
 * @param string $country ISO code.
 */
function lisay_validate_checkout_city( string $value, string $country ): ?string {
	$value = trim( $value );
	if ( $value === '' ) {
		return 'Заполните поле';
	}
	if ( $country === 'BY' ) {
		if ( mb_strlen( $value ) < 2 ) {
			return 'Проверьте введенные данные';
		}
		if ( ! preg_match( '/^[\p{L}\d\s.\'\-]+$/u', $value ) ) {
			return 'Проверьте введенные данные';
		}
		return null;
	}
	return lisay_validate_place_name( $value );
}

/**
 * @param string $value Region / state.
 * @param string $country ISO code.
 */
function lisay_validate_checkout_region( string $value, string $country ): ?string {
	$value = trim( $value );
	if ( $value === '' ) {
		return 'Заполните поле';
	}
	if ( $country === 'BY' ) {
		return in_array( $value, lisay_by_regions(), true )
			? null
			: 'Выберите область из списка';
	}
	return lisay_validate_place_name( $value );
}

/**
 * Place name (intl city/region): letters, ≥2, two-letter rule.
 *
 * @param string $value Raw.
 */
function lisay_validate_place_name( string $value ): ?string {
	$value = trim( $value );
	if ( $value === '' ) {
		return 'Заполните поле';
	}
	if ( mb_strlen( $value ) < 2 ) {
		return 'Проверьте введенные данные';
	}
	if ( preg_match( '/[^\p{L}\s\-]/u', $value ) ) {
		return 'Проверьте введенные данные';
	}
	preg_match_all( '/\p{L}/u', $value, $m );
	$letters = $m[0] ?? array();
	$count   = count( $letters );
	if ( $count > 0 && $count < 2 ) {
		return 'Проверьте введенные данные';
	}
	if ( $count === 2 ) {
		$a     = mb_strtolower( $letters[0] );
		$b     = mb_strtolower( $letters[1] );
		$vowel = static function ( string $ch ): bool {
			return (bool) preg_match( '/[аеёиоуыэюяaeiouy]/u', $ch );
		};
		$va    = $vowel( $a );
		$vb    = $vowel( $b );
		if ( $a === $b || ( $va && $vb ) || ( ! $va && ! $vb ) ) {
			return 'Проверьте введенные данные';
		}
	}
	return null;
}

/**
 * @param string $value Street line.
 */
function lisay_validate_street_address( string $value ): ?string {
	$value = trim( $value );
	if ( $value === '' ) {
		return 'Заполните поле';
	}
	if ( mb_strlen( $value ) < 3 ) {
		return 'Проверьте введенные данные';
	}
	return null;
}

/**
 * @param string $value Postcode.
 * @param string $country ISO code.
 */
function lisay_validate_checkout_postcode( string $value, string $country ): ?string {
	$value = trim( $value );
	if ( $value === '' ) {
		return 'Заполните поле';
	}
	if ( $country === 'BY' ) {
		return preg_match( '/^2\d{5}$/', $value ) ? null : 'Проверьте введённый индекс';
	}
	return mb_strlen( $value ) < 3 ? 'Проверьте введённый индекс' : null;
}

add_action(
	'woocommerce_after_checkout_validation',
	static function ( $data, $errors ): void {
		if ( ! function_exists( 'WC' ) || ! WC()->cart || ! WC()->cart->needs_shipping() ) {
			return;
		}
		if ( ! $errors instanceof WP_Error ) {
			return;
		}
		$country = isset( $data['billing_country'] ) ? (string) $data['billing_country'] : '';
		$city    = isset( $data['billing_city'] ) ? (string) $data['billing_city'] : '';
		$hint    = lisay_validate_checkout_city( $city, $country );
		if ( $hint !== null ) {
			$errors->add( 'billing_city', $hint );
		}
		$postcode = isset( $data['billing_postcode'] ) ? (string) $data['billing_postcode'] : '';
		$hint     = lisay_validate_checkout_postcode( $postcode, $country );
		if ( $hint !== null ) {
			$errors->add( 'billing_postcode', $hint );
		}
		$state = isset( $data['billing_state'] ) ? (string) $data['billing_state'] : '';
		$hint  = lisay_validate_checkout_region( $state, $country );
		if ( $hint !== null ) {
			$errors->add( 'billing_state', $hint );
		}
		$street = isset( $data['billing_address_1'] ) ? (string) $data['billing_address_1'] : '';
		$hint   = lisay_validate_street_address( $street );
		if ( $hint !== null ) {
			$errors->add( 'billing_address_1', $hint );
		}
	},
	10,
	2
);