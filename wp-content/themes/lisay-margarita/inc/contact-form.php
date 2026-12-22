<?php
/**
 * Contact feedback forms (REST + mail).
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * @return array<string, array{
 *     modalTitle: string,
 *     modalDescription: string,
 *     emailSubject: string,
 *     submitLabel: string,
 *     fields: list<array{name: string, type: string, label: string, required: bool, placeholder?: string, autocomplete?: string}>
 * }>
 */
function lisay_contact_form_variants(): array {
	return array(
		'sessions'     => array(
			'modalTitle'       => 'Запись на личную сессию',
			'modalDescription' => 'Расскажите о себе и удобном времени — Маргарита ответит для согласования сессии.',
			'emailSubject'     => 'Запись на личную сессию',
			'submitLabel'      => 'Записаться',
			'fields'           => array(
				array(
					'name'         => 'name',
					'type'         => 'text',
					'label'        => 'Имя',
					'required'     => true,
					'autocomplete' => 'name',
				),
				array(
					'name'         => 'email_or_phone',
					'type'         => 'email_or_phone',
					'label'        => 'Телефон или почта',
					'required'     => true,
					'autocomplete' => 'email',
				),
				array(
					'name'        => 'city',
					'type'        => 'text',
					'label'       => 'Город',
					'required'    => false,
					'placeholder' => 'Например: Минск',
				),
				array(
					'name'        => 'preferred_time',
					'type'        => 'text',
					'label'       => 'Предпочтительные даты и время',
					'required'    => false,
					'placeholder' => 'Удобные дни и интервал',
				),
				array(
					'name'     => 'message',
					'type'     => 'textarea',
					'label'    => 'Коротко о запросе',
					'required' => false,
				),
			),
		),
		'cooperation'  => array(
			'modalTitle'       => 'Сотрудничество и мероприятия',
			'modalDescription' => 'Приглашения на интервью, выступления, совместные проекты и другие предложения.',
			'emailSubject'     => 'Предложение о сотрудничестве',
			'submitLabel'      => 'Отправить',
			'fields'           => array(
				array(
					'name'     => 'name_role',
					'type'     => 'text',
					'label'    => 'Имя и роль',
					'required' => true,
				),
				array(
					'name'     => 'organization',
					'type'     => 'text',
					'label'    => 'Организация / проект',
					'required' => false,
				),
				array(
					'name'         => 'email_or_phone',
					'type'         => 'email_or_phone',
					'label'        => 'Телефон или почта',
					'required'     => true,
					'autocomplete' => 'email',
				),
				array(
					'name'     => 'message',
					'type'     => 'textarea',
					'label'    => 'Кратко о предложении',
					'required' => true,
				),
			),
		),
		'products'     => array(
			'modalTitle'       => 'Продукты и заказы',
			'modalDescription' => 'Вопросы об авторских продуктах, заказах и доставке.',
			'emailSubject'     => 'Вопрос о продуктах и заказе',
			'submitLabel'      => 'Написать',
			'fields'           => array(
				array(
					'name'         => 'name',
					'type'         => 'text',
					'label'        => 'Имя',
					'required'     => true,
					'autocomplete' => 'name',
				),
				array(
					'name'         => 'email_or_phone',
					'type'         => 'email_or_phone',
					'label'        => 'Телефон или почта',
					'required'     => true,
					'autocomplete' => 'email',
				),
				array(
					'name'        => 'order_number',
					'type'        => 'text',
					'label'       => 'Номер заказа',
					'required'    => false,
					'placeholder' => 'Если уже оформляли заказ',
				),
				array(
					'name'     => 'message',
					'type'     => 'textarea',
					'label'    => 'Вопрос',
					'required' => true,
				),
			),
		),
	);
}

/**
 * Config exposed to the contacts page script.
 *
 * @return array<string, mixed>
 */
function lisay_contact_form_client_config(): array {
	$variants = lisay_contact_form_variants();
	$public   = array();

	foreach ( $variants as $id => $variant ) {
		$public[ $id ] = array(
			'title'       => $variant['modalTitle'],
			'description' => $variant['modalDescription'],
			'submitLabel' => $variant['submitLabel'],
			'fields'      => $variant['fields'],
		);
	}

	return array(
		'variants'    => $public,
		'restUrl'     => rest_url( 'lisay/v1/contact' ),
		'nonce'       => wp_create_nonce( 'lisay_contact' ),
		'consentUrl'  => lisay_page_url( 'consent', '/consent/' ),
		'privacyUrl'  => lisay_page_url( 'privacy', '/privacy/' ),
		'success'     => array(
			'title'     => 'Спасибо за обращение',
			'text'      => 'Свяжемся с вами в ближайшее время',
			'homeLabel' => __( 'На главную', 'lisay-margarita' ),
			'homeUrl'   => home_url( '/' ),
			'iconUrl'   => lisay_public_url( 'icons/order-success.svg' ),
		),
		'errors'      => array(
			'generic'  => 'Не удалось отправить. Попробуйте позже или напишите на hello@marharytalisai.org.',
			'rateLimit'=> 'Слишком много отправок. Подождите немного и попробуйте снова.',
		),
	);
}

/**
 * @param string $ip Client IP.
 */
function lisay_contact_rate_limit_exceeded( string $ip ): bool {
	$key   = 'lisay_contact_' . md5( $ip );
	$count = (int) get_transient( $key );
	if ( $count >= 8 ) {
		return true;
	}
	set_transient( $key, $count + 1, HOUR_IN_SECONDS );
	return false;
}

/**
 * @param string $value Text field value.
 */
function lisay_validate_contact_text( string $value, bool $required = false ): ?string {
	$value = trim( $value );
	if ( $value === '' ) {
		return $required ? 'Заполните поле' : null;
	}
	if ( mb_strlen( $value ) < 2 ) {
		return 'Проверьте введенные данные';
	}

	preg_match_all( '/\p{L}/u', $value, $letter_matches );
	$letters = $letter_matches[0] ?? array();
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
 * @param string $name Field name.
 * @param string $type Field type.
 */
function lisay_contact_field_needs_text_validation( string $name, string $type ): bool {
	if ( $type !== 'text' && $type !== 'textarea' ) {
		return false;
	}
	return ! in_array( $name, array( 'preferred_time', 'order_number' ), true );
}

/**
 * @param string $value Contact string.
 */
function lisay_validate_contact_email_or_phone( string $value ): ?string {
	$value = trim( $value );
	if ( $value === '' ) {
		return 'Заполните поле';
	}

	if ( str_starts_with( $value, '+' ) ) {
		$digits = strlen( preg_replace( '/\D/', '', $value ) ?? '' );
		return $digits >= 10 ? null : 'Проверьте введенные данные';
	}

	if ( str_contains( $value, '@' ) || preg_match( '/[a-zA-Z]/', $value ) ) {
		return is_email( $value ) ? null : 'Проверьте введенные данные';
	}

	$candidates = array( $value );
	if ( str_starts_with( $value, '8' ) ) {
		$candidates[] = '+7' . substr( preg_replace( '/\D/', '', $value ) ?? '', 1 );
	}
	$digits_only = preg_replace( '/\D/', '', $value ) ?? '';
	if ( str_starts_with( $digits_only, '375' ) ) {
		$candidates[] = '+' . $digits_only;
	}
	$candidates[] = '+' . $digits_only;

	foreach ( $candidates as $candidate ) {
		$d = strlen( preg_replace( '/\D/', '', $candidate ) ?? '' );
		if ( $d >= 10 ) {
			return null;
		}
	}

	if ( is_email( $value ) ) {
		return null;
	}

	return 'Проверьте введенные данные';
}

/**
 * @param string               $variant Form id.
 * @param array<string, mixed> $values  Raw submitted fields.
 * @return array{ok: true}|array{ok: false, errors: array<string, string>}
 */
function lisay_contact_validate_submission( string $variant, array $values ): array {
	$variants = lisay_contact_form_variants();
	if ( ! isset( $variants[ $variant ] ) ) {
		return array(
			'ok'     => false,
			'errors' => array( '_form' => 'unknown_variant' ),
		);
	}

	if ( ! empty( $values['company'] ) ) {
		return array( 'ok' => true );
	}

	$errors = array();
	$config = $variants[ $variant ]['fields'];

	foreach ( $config as $field ) {
		$name  = $field['name'];
		$value = isset( $values[ $name ] ) ? trim( (string) $values[ $name ] ) : '';

		if ( $field['required'] && $value === '' ) {
			$errors[ $name ] = 'Заполните поле';
			continue;
		}

		if ( $value === '' ) {
			continue;
		}

		if ( $field['type'] === 'email' && ! is_email( $value ) ) {
			$errors[ $name ] = 'Укажите корректный email';
		}

		if ( $field['type'] === 'tel' && strlen( preg_replace( '/\D/', '', $value ) ?? '' ) < 7 ) {
			$errors[ $name ] = 'Укажите корректный номер';
		}

		if ( $field['type'] === 'email_or_phone' ) {
			$hint = lisay_validate_contact_email_or_phone( $value );
			if ( $hint !== null ) {
				$errors[ $name ] = $hint;
			}
		}

		if ( $name === 'message' && $value !== '' ) {
			$words = preg_split( '/\s+/u', $value, -1, PREG_SPLIT_NO_EMPTY );
			if ( ! is_array( $words ) || count( $words ) < 3 ) {
				$errors[ $name ] = 'Опишите подробнее';
			}
		} elseif ( lisay_contact_field_needs_text_validation( $name, $field['type'] ) ) {
			$hint = lisay_validate_contact_text( $value, (bool) $field['required'] );
			if ( $hint !== null ) {
				$errors[ $name ] = $hint;
			}
		}
	}

	if ( empty( $values['consent'] ) || $values['consent'] !== '1' ) {
		$errors['consent'] = 'Нужно согласие на обработку данных';
	}

	if ( $errors !== array() ) {
		return array( 'ok' => false, 'errors' => $errors );
	}

	return array( 'ok' => true );
}

/**
 * @param string               $variant Form id.
 * @param array<string, mixed> $values  Validated fields.
 */
function lisay_contact_send_mail( string $variant, array $values ): bool {
	$variants = lisay_contact_form_variants();
	$config   = $variants[ $variant ];
	$to       = lisay_theme_mod( 'lisay_contact_email', 'hello@marharytalisai.org' );

	$lines   = array();
	$lines[] = 'Новое обращение с сайта: ' . $config['modalTitle'];
	$lines[] = 'Страница: ' . home_url( '/contacts/' );
	$lines[] = 'Дата: ' . wp_date( 'Y-m-d H:i:s' );
	$lines[] = '';
	$lines[] = '---';

	foreach ( $config['fields'] as $field ) {
		$name  = $field['name'];
		$value = isset( $values[ $name ] ) ? trim( (string) $values[ $name ] ) : '';
		if ( $value === '' ) {
			continue;
		}
		$lines[] = $field['label'] . ': ' . $value;
	}

	$body = implode( "\n", $lines );

	$reply_email = '';
	if ( isset( $values['email'] ) && is_email( (string) $values['email'] ) ) {
		$reply_email = (string) $values['email'];
	} elseif ( isset( $values['email_or_phone'] ) && is_email( (string) $values['email_or_phone'] ) ) {
		$reply_email = (string) $values['email_or_phone'];
	}

	$headers = array( 'Content-Type: text/plain; charset=UTF-8' );
	if ( $reply_email !== '' ) {
		$headers[] = 'Reply-To: ' . $reply_email;
	}

	return wp_mail( $to, $config['emailSubject'], $body, $headers );
}

/**
 * @param WP_REST_Request $request Request.
 * @return WP_REST_Response|WP_Error
 */
function lisay_rest_contact_submit( WP_REST_Request $request ) {
	$nonce = $request->get_header( 'X-Lisay-Nonce' );
	if ( ! is_string( $nonce ) || ! wp_verify_nonce( $nonce, 'lisay_contact' ) ) {
		return new WP_REST_Response(
			array( 'ok' => false, 'message' => 'invalid_nonce' ),
			403
		);
	}

	$ip = isset( $_SERVER['REMOTE_ADDR'] ) ? (string) $_SERVER['REMOTE_ADDR'] : '';
	if ( $ip !== '' && lisay_contact_rate_limit_exceeded( $ip ) ) {
		return new WP_REST_Response(
			array( 'ok' => false, 'message' => 'rate_limit' ),
			429
		);
	}

	$variant = sanitize_key( (string) $request->get_param( 'variant' ) );
	$fields  = $request->get_param( 'fields' );
	if ( ! is_array( $fields ) ) {
		$fields = array();
	}

	$payload = array(
		'company' => sanitize_text_field( (string) $request->get_param( 'company' ) ),
		'consent' => sanitize_text_field( (string) ( $fields['consent'] ?? '' ) ),
	);
	foreach ( $fields as $key => $value ) {
		if ( ! is_string( $key ) ) {
			continue;
		}
		$key = sanitize_key( $key );
		if ( $key === 'consent' ) {
			$payload['consent'] = sanitize_text_field( (string) $value );
			continue;
		}
		$payload[ $key ] = is_string( $value ) ? sanitize_textarea_field( $value ) : '';
	}

	$validated = lisay_contact_validate_submission( $variant, $payload );
	if ( ! $validated['ok'] ) {
		return new WP_REST_Response(
			array(
				'ok'     => false,
				'errors' => $validated['errors'],
			),
			400
		);
	}

	if ( ! empty( $payload['company'] ) ) {
		return new WP_REST_Response( array( 'ok' => true ), 200 );
	}

	if ( ! lisay_contact_send_mail( $variant, $payload ) ) {
		return new WP_REST_Response(
			array( 'ok' => false, 'message' => 'mail_failed' ),
			500
		);
	}

	return new WP_REST_Response( array( 'ok' => true ), 200 );
}

add_action(
	'rest_api_init',
	static function (): void {
		register_rest_route(
			'lisay/v1',
			'/contact',
			array(
				'methods'             => 'POST',
				'callback'            => 'lisay_rest_contact_submit',
				'permission_callback' => '__return_true',
			)
		);
	}
);