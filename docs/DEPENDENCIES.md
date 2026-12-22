# Dependencies — Лисай Маргарита

Канон требований: [`PROJECT_SPEC.md`](./PROJECT_SPEC.md).  
Только бесплатные / официальные модули, если не согласовано иное. **Не коммитить** плагины wordpress.org и ядро WP.

## Фаза A (Next / Vercel)

| Пакет | Зачем |
| --- | --- |
| Next.js 16, React 19, Tailwind 4 | Демо и согласование UI |
| Vercel (free) | Публичный preview до домена |

Живые платежи, SMTP и Белпочта на Next **не** подключаются.

## Фаза B — Docker / CMS

| Пакет | Зачем | Этап |
| --- | --- | --- |
| WordPress `7.2.0-php8.2-apache` (Docker) | CMS | B0 |
| MariaDB 11 | БД | B0 |
| WooCommerce | Магазин | B0 |
| WP-CLI (compose profile `cli`) | Установка / сиды | B0 |
| phpMyAdmin (profile `tools`) | Опционально | — |
| Mailpit | Локальные письма (трек, заказы) | B4 |
| Tailwind CSS + `@tailwindcss/typography` (на хосте, в теме) | Стили темы | B1 |

## Плагины Woo (ставить в админке / WP-CLI, не в git)

| Плагин | Назначение |
| --- | --- |
| **WebPay** (официальный модуль) | Оплата; НПД / самозанятый |
| Direct bank transfer (встроенный Woo) | Резерв без API |
| **CURCY – WooCommerce Multi Currency** (free) | Валюта в шапке |
| Rank Math **или** Yoast SEO (free) | SEO (один) |
| Contact Form 7 + Flamingo **или** свой handler | Контакты |

## Свой код в git

| Пакет | Путь |
| --- | --- |
| Тема `lisay-margarita` | `wp-content/themes/lisay-margarita/` |
| Плагин доставки/трека `lisay-belpost-world` | `wp-content/plugins/lisay-belpost-world/` |

Секреты WebPay / хостинга — только `.env` / админка, **не в git**.

## Не ставить без запроса

Elementor Pro и page builders как основа темы; платный ACF Pro; платный кэш «ради галочки»; прямое API Белпочты без договора юрлица/ИП; LocalWP вместо Docker.
