<?php
/**
 * Contacts page cards (parity with Next contacts).
 *
 * @package Lisay_Margarita
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * @return list<array{variant: string, title: string, text: string, cta: array{label: string}}>
 */
function lisay_contacts_cards(): array {
	return array(
		array(
			'variant' => 'sessions',
			'title'   => 'Личные сессии',
			'text'    => 'Индивидуальная работа, личные вопросы и возможность глубже познакомиться с собой.',
			'cta'     => array(
				'label' => 'Записаться',
			),
		),
		array(
			'variant' => 'cooperation',
			'title'   => 'Общение и сотрудничество',
			'text'    => 'Приглашения на мероприятия, интервью, выступления, совместные проекты и другие предложения.',
			'cta'     => array(
				'label' => 'Связаться',
			),
		),
		array(
			'variant' => 'products',
			'title'   => 'Продукты и заказы',
			'text'    => 'Вопросы об авторских продуктах Маргариты, заказах, доставке и приобретении.',
			'cta'     => array(
				'label' => 'Написать',
			),
		),
	);
}