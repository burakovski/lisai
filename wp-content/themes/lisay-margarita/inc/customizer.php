<?php
/**
 * Customizer: legal requisites and contacts (footer).
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'customize_register',
	static function ( WP_Customize_Manager $wp_customize ): void {
		$wp_customize->add_section(
			'lisay_legal',
			array(
				'title'    => __( 'Реквизиты и контакты', 'lisay-margarita' ),
				'priority' => 30,
			)
		);

		$fields = array(
			'lisay_legal_name'     => array( 'label' => __( 'Продавец (ФИО)', 'lisay-margarita' ), 'default' => 'Лисай Маргарита' ),
			'lisay_legal_status'   => array( 'label' => __( 'Статус', 'lisay-margarita' ), 'default' => 'ИП' ),
			'lisay_legal_unp'      => array( 'label' => __( 'УНП', 'lisay-margarita' ), 'default' => '591447680' ),
			'lisay_legal_address'  => array(
				'label'   => __( 'Адрес', 'lisay-margarita' ),
				'default' => 'Гродненская область, г. Волковыск, ул. Горбатова, д. 7, кв. 4',
				'type'    => 'textarea',
			),
			'lisay_contact_email'  => array( 'label' => __( 'Email', 'lisay-margarita' ), 'default' => 'hello@marharytalisai.org' ),
			'lisay_telegram_url'   => array( 'label' => __( 'Telegram URL', 'lisay-margarita' ), 'default' => 'https://t.me/lisai_marharyta' ),
			'lisay_instagram_url'  => array(
				'label'   => __( 'Instagram URL', 'lisay-margarita' ),
				'default' => 'https://www.instagram.com/marharyta_lisai/',
			),
		);

		foreach ( $fields as $id => $field ) {
			$wp_customize->add_setting(
				$id,
				array(
					'default'           => $field['default'],
					'sanitize_callback' => static function ( $value ) use ( $field ) {
						if ( ( $field['type'] ?? '' ) === 'textarea' ) {
							return sanitize_textarea_field( (string) $value );
						}
						if ( str_contains( $id, '_url' ) ) {
							return esc_url_raw( (string) $value );
						}
						return sanitize_text_field( (string) $value );
					},
				)
			);

			$wp_customize->add_control(
				$id,
				array(
					'label'   => $field['label'],
					'section' => 'lisay_legal',
					'type'    => ( $field['type'] ?? '' ) === 'textarea' ? 'textarea' : 'text',
				)
			);
		}
	}
);