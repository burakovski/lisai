# Текущая реализация проекта «Лисай Маргарита»

**Дата среза:** 22.12.2026  
**Канон требований:** [PROJECT_SPEC.md](./PROJECT_SPEC.md) (техническое задание)  
**Приоритет работ:** фаза **B** — доделать WP/Woo (см. §10 PROJECT_SPEC и `.cursor/rules/project.mdc`).

---

## 1. Архитектура в двух фазах

| Фаза | Стенд | Роль |
|------|--------|------|
| **A** | Next.js `:3012`, Vercel preview | Согласование IA и дизайна с клиентом; корзина и оплата **мок** |
| **B** | WordPress + WooCommerce `:3013` (Docker) | Будущий прод: реальный магазин, админка, интеграции |

Контент демо в Next: `src/data/`. На WP тот же каталог подтягивается в Woo через `npm run wp:export-content` и `npm run wp:bootstrap` (JSON в `scripts/wp/`).

---

## 2. Фаза A — Next.js (что есть сейчас)

**Стек:** Next.js 16 App Router, React 19, Tailwind 4, TypeScript.

**Запуск:** `npm run dev` → http://localhost:3012

### Страницы

| URL | Реализация |
|-----|------------|
| `/` | Главная (hero, about, oracle, FAQ и др.) |
| `/catalog`, `/catalog/[slug]` | Каталог и карточка товара (демо-данные) |
| `/prices` | Таблица цен из `products.ts` |
| `/blog`, `/blog/[slug]` | Блог из `posts.ts` |
| `/delivery`, `/contacts`, `/cookies`, `/privacy`, `/offer`, `/consent`, `/returns` | Юридические и инфо-страницы |
| `/cart`, `/checkout` | UX корзины и оформления **без** платёжного API |
| `/account` | Заглушка («в проде — Woo My Account») |
| `/api/by-places` | Подсказки индекса BY (для checkout на Next) |

### Ограничения фазы A

- Нет WebPay, SMTP, живой Белпочты, авторизации.
- Не дублируется бизнес-логика Woo — только визуальный и UX-черновик.

---

## 3. Фаза B — WordPress + WooCommerce (что есть сейчас)

**Запуск:** `cp .env.wp.example .env` → `npm run wp:bootstrap`  
**Сайт:** http://localhost:3013  
**Админка:** http://localhost:3013/wp-admin/ (логин в `.env`)

### Инфраструктура

- Docker: `wordpress:7.2.0-php8.2-apache`, MariaDB 11, том `wp_data` для ядра WP.
- В git: тема `wp-content/themes/lisay-margarita`, плагин `wp-content/plugins/lisay-belpost-world`, скрипты `scripts/wp/`.
- WooCommerce **11.3.2** ставится bootstrap-скриптом (`WOOCOMMERCE_VERSION` в `.env.wp.example`).
- mu-plugin `wp-content/mu-plugins/lisay-local-dev.php` — меньше шума про HTTPS на localhost.

### Контент и сиды

Команда `npm run wp:bootstrap`:

1. Обновляет ядро WP и Woo (версии из compose / env).
2. Активирует тему и плагин Belpost.
3. Экспортирует данные из Next → `catalog-seed.json`, `pages-seed.json`, `posts-seed.json`.
4. Импортирует **7 товаров** в Woo (все опубликованы), юрстраницы, **3 поста блога**, меню Primary.
5. Настраивает зоны доставки (`scripts/wp/seed-shipping.php`).

**Витрина `/shop/`:** отображаются **3** товара (оракул) — фильтр `lisay_catalog_slugs()` в `inc/woo-shop.php`, parity с Next `/catalog`. Остальные 4 (сессии, практики и т.д.) в админке, на витрине скрыты — **нужно подтвердить у клиента** (см. PROJECT_SPEC §0).

Повторный bootstrap **синхронизирует** товары/страницы по slug (может перезаписать тексты из seed). **На проде/стейдже после сдачи клиенту bootstrap не запускать** без согласования.

### Тема `lisay-margarita`

| Область | Файлы / поведение |
|---------|-------------------|
| Главная | `front-page.php`, секции в `template-parts/home/` (в т.ч. WebGL smoke) |
| Магазин | `woocommerce/archive-product.php` — витрина «Оракул» |
| Карточка товара | `woocommerce/content-single-product.php` — parity с Next (mobile hero, sticky колонка, галерея, specs, FAQ для оракула) |
| Корзина / checkout | `woocommerce/cart/`, `checkout/` — кастомная вёрстка, thank you |
| Блог | `home.php`, `single.php`, B2 |
| Контакты | `page-contacts.php` |
| Шапка / подвал | `template-parts/site-header.php`, `site-footer.php`; корзина с фрагментами AJAX |
| Реквизиты НПД | Customizer (`inc/customizer.php`) |
| Стили | Tailwind → `assets/css/main.css` (`npm run theme:css`) |

Сверка Next ↔ WP: [PARITY.md](./PARITY.md).

### Плагин `lisay-belpost-world`

| Функция | Статус |
|---------|--------|
| Метод доставки по весу (`lisay_belpost_world`) | Реализован, зоны «Беларусь» + остальной мир в seed |
| Трек-номер в заказе, письмо при Completed | Код в плагине есть; **E2E не проверено** (Mailpit не в docker-compose) |
| API Белпочты | Не используется (по ТЗ — только после договора ИП) |

### WooCommerce — настройки

- Валюта **BYN**, магазин не в режиме Coming soon.
- Физические товары с весом (кг) для расчёта доставки; виртуальные — без доставки.
- Категории из seed: Оракул, Сессии, Практики и др.

---

## 4. Что ещё не сделано (по ТЗ)

См. также [PHASE_B_REMAINING.md](./PHASE_B_REMAINING.md).

| Блок | Статус |
|------|--------|
| WebPay (тест / прод) | Не подключён |
| CURCY (мультивалюта в шапке) | Слот в теме есть, плагин не ставится |
| Mailpit в docker-compose + SMTP для писем | Не в compose |
| SEO-плагин (Rank Math / Yoast) | Не ставится |
| Contact Form 7 / обработчик контактов | По этапу B5 |
| Личный кабинет (полный My Account) | Базовый Woo |
| Хостинг BY, БелГИЭ, реестр, домен | **Требует подтверждения** — см. PROJECT_SPEC §0 |
| WebPay, статус НПД | **Требует подтверждения** перед продом |
| Motion на Next | После согласования дизайна |
| Приёмка фазы A клиентом | По ситуации; прод-цель — WP |

Этапные чеклисты: [B0.md](./B0.md) … [B3.md](./B3.md). B4 (Belpost): плагин готов; B3 (checkout UI) — см. [B3.md](./B3.md), расчёт доставки на checkout — через зоны Woo + плагин.

---

## 5. Полезные команды

```bash
npm run dev               # Next :3012
npm run wp:up             # Docker WP
npm run wp:bootstrap      # полная заливка контента + Woo
npm run wp:admin-tidy     # убрать мусорные плагины, Belpost on
npm run theme:css         # пересобрать CSS темы
npm run wp:export-content # Next → seed JSON
```

---

## 6. Связанные документы

| Документ | Назначение |
|----------|------------|
| [PROJECT_SPEC.md](./PROJECT_SPEC.md) | **ТЗ (канон)** |
| [DEPENDENCIES.md](./DEPENDENCIES.md) | Плагины и образы |
| [TZ.md](./TZ.md) | Ссылки на ТЗ и этот файл |
| [PARITY.md](./PARITY.md) | Чеклист Next ↔ WP |