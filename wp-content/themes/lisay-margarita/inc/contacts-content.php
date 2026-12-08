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
 * @return list<array{title: string, text: string, cta: array{label: string, href: string}}>
 */
function lisay_contacts_cards(): array {
	$email = lisay_theme_mod( 'lisay_contact_email', 'hello@marharytalisai.org' );

	$mailto = static function ( string $subject, string $body ) use ( $email ): string {
		return 'mailto:' . rawurlencode( $email ) . '?subject=' . rawurlencode( $subject ) . '&body=' . rawurlencode( $body );
	};

	return array(
		array(
			'title' => 'Личные сессии',
			'text'  => 'Индивидуальная работа, личные вопросы и возможность глубже познакомиться с собой.',
			'cta'   => array(
				'label' => 'Записаться',
				'href'  => $mailto(
					'Запись на личную сессию',
					"Здравствуйте, Маргарита!\n\nХочу записаться на личную сессию.\n\nИмя:\nГород / часовой пояс:\nПредпочтительные даты и время:\nКоротко о запросе:"
				),
			),
		),
		array(
			'title' => 'Общение и сотрудничество',
			'text'  => 'Приглашения на мероприятия, интервью, выступления, совместные проекты и другие предложения.',
			'cta'   => array(
				'label' => 'Связаться',
				'href'  => $mailto(
					'Предложение о сотрудничестве',
					"Здравствуйте, Маргарита!\n\nПишу по поводу сотрудничества / мероприятия / интервью.\n\nИмя и роль:\nОрганизация / проект:\nФормат и даты:\nКратко о предложении:"
				),
			),
		),
		array(
			'title' => 'Продукты и заказы',
			'text'  => 'Вопросы об авторских продуктах Маргариты, заказах, доставке и приобретении.',
			'cta'   => array(
				'label' => 'Написать',
				'href'  => $mailto(
					'Вопрос о продуктах и заказе',
					"Здравствуйте, Маргарита!\n\nУ меня вопрос по продуктам / заказу / доставке.\n\nИмя:\nНомер заказа (если есть):\nВопрос:"
				),
			),
		),
	);
}