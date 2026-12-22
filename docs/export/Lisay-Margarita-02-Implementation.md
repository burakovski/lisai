# Лисай Маргарита — документ 2 из 2: Реализация и руководства

**Собрано:** 22.12.2026

---



# Текущая реализация проекта «Лисай Маргарита»

**Дата среза:** 22.12.2025  
**Канон требований:** [PROJECT_SPEC.md](./PROJECT_SPEC.md) (техническое задание)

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
4. Импортирует **7 товаров**, юрстраницы, **3 поста блога**, меню Primary.
5. Настраивает зоны доставки (`scripts/wp/seed-shipping.php`).

Повторный bootstrap **синхронизирует** товары/страницы по slug (может перезаписать тексты из seed).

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
| Трек-номер в заказе, письмо при Completed | Реализован |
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
| Хостинг, домен, перенос на стейдж | Вне репозитория |
| Motion на Next | После согласования дизайна |
| Приёмка фазы A клиентом | Открыта |

Этапные чеклисты: [B0.md](./B0.md) … [B3.md](./B3.md).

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

---

# README (запуск проекта)

# Лисай Маргарита

Витрина и блог бренда Лисай Маргарита.  
**ТЗ:** [`docs/PROJECT_SPEC.md`](./docs/PROJECT_SPEC.md) · [на GitHub](https://github.com/burakovski/lisai/blob/main/docs/PROJECT_SPEC.md)  
**Реализация сейчас:** [`docs/CURRENT_IMPLEMENTATION.md`](./docs/CURRENT_IMPLEMENTATION.md) · плагины: [`docs/DEPENDENCIES.md`](./docs/DEPENDENCIES.md).

## Две фазы

| Фаза | Что | Зачем |
|------|-----|--------|
| **A (сейчас)** | Next.js → демо на **Vercel free** | Согласовать структуру и дизайн с клиентом до домена |
| **B (после «ок»)** | WordPress + WooCommerce + тема + Belpost-плагин | Прод: WebPay, Белпочта, блог, кабинет |

Текущий Next UI — **черновик**. Motion — после правок дизайна. Живая оплата только на WP.

## Фаза A — макет

```bash
npm install
npm run dev
```

- Локально: [http://localhost:3012](http://localhost:3012) — закладка **«Лисай Маргарита local (макет)»**
- Публично: Vercel (`*.vercel.app`) по отдельной команде на деплой

## Брейкпоинты

Tailwind v4 defaults + кастомные `xxs` / `xs` в `@theme`. Колонка — **мин. ширина** (`min-width`), mobile-first.

| Префикс | Мин. ширина | Ориентир |
|---------|-------------|----------|
| `xxs:` | 0px | sticky buy bar: «Купить» / «Очистить» hug по лейблу; степпер / «К оформлению» — остаток |
| `xs:` | 360px | buy bar: две колонки на всю ширину |
| `sm:` | 640px | mobile → tablet; oracle: инфо слева, галерея справа в 1 колонку. Ниже 640: hero под хедером, цена → название → кнопки в ряд |
| `md:` | 768px | tablet |
| `lg:` | 1024px | laptop (nav desktop, oracle галерея 2 col) |
| `xl:` | 1280px | desktop |
| `2xl:` | 1536px | wide desktop |

Дополнительно по высоте: `@media (max-height: 820px)` в hero — цитата в потоке со скроллом страницы.

| Путь | Раздел |
|------|--------|
| `/` | Главная |
| `/catalog` | Оракул |
| `/catalog/[slug]` | Карточка |
| `/prices` | Цены |
| `/blog` | Блог |
| `/delivery` | Доставка и оплата (инфо) |
| `/contacts` | Контакты |
| `/cart` | Корзина (мок) |
| `/account` | Заглушка кабинета |
| `/cookies` | Положение о cookie |

## Фаза B — WordPress (локально)

**Этап B0** (стенд + Woo + каталог):

```bash
cp .env.wp.example .env
npm run wp:bootstrap
```

Подробно: [`docs/B0.md`](./docs/B0.md). Тема: [`docs/B1.md`](./docs/B1.md), блог [`docs/B2.md`](./docs/B2.md), магазин [`docs/B3.md`](./docs/B3.md). После правок — `npm run theme:css`; демо-посты — `npm run wp:bootstrap`.

- WP: [http://localhost:3013](http://localhost:3013) — закладка **«Лисай Маргарита local (WP)»**
- Админка: `/wp-admin/` (логин в `.env`)
- Тема в git: `wp-content/themes/lisay-margarita`
- Плагин доставки (этап B4): `wp-content/plugins/lisay-belpost-world`
- WooCommerce ставится bootstrap-скриптом; WebPay, CURCY — позже, **не в git**

## Бриф

Google Sheets «Eskviz-бриф на разработку сайта» (15.11.2026).  
Контакт: Ирина, +375 44 546-53-50. Продавец — самозанятый РБ (НПД).


---

# Этап B0

# Этап B0 — локальный WordPress + WooCommerce

Цель: поднять стенд на **http://localhost:3013**, активировать тему, WooCommerce, юрстраницы-заглушки и каталог товаров для редактирования в админке.

## Быстрый старт

Нужен запущенный **Docker Desktop**.

```bash
cp .env.wp.example .env   # если ещё нет
npm run wp:bootstrap
```

Или по шагам:

```bash
docker compose up -d
npm run wp:bootstrap
```

**Админка:** `http://localhost:3013/wp-admin/`  
Логин/пароль по умолчанию — в `.env` (`WP_ADMIN_USER` / `WP_ADMIN_PASSWORD`).

## Что делает bootstrap

1. Устанавливает WordPress (если том пустой).
2. Ставит и включает **WooCommerce**, валюта **BYN**.
3. Активирует тему **`lisay-margarita`**.
4. Создаёт страницы: доставка, контакты, оферта, политика, cookie, согласие, возврат, цены (черновики).
5. Экспортирует контент из Next (`npm run wp:export-content`) → JSON в `scripts/wp/`.
6. Импортирует страницы, блог и товары из `*-seed.json` (создание + синхронизация по slug).
6. Собирает меню **primary** (магазин, доставка, контакты).

## Контент для клиента

| Раздел | Где править |
|--------|-------------|
| Товары | Товары → Все товары |
| Статьи блога | Записи → Добавить (Gutenberg) |
| Юрстраницы | Страницы |
| Меню | Внешний вид → Меню |

Обновить каталог из макета Next:

```bash
npm run wp:export-content   # каталог, юрстраницы, блог → scripts/wp/*-seed.json
npm run wp:bootstrap        # залить в WP; повторный прогон обновляет тексты из Next
```

**Важно:** повторный bootstrap **перезапишет** содержимое страниц и товаров из seed. Правки только в админке без обновления JSON — не запускайте export/bootstrap, иначе они затрутся.

## Полезно

- phpMyAdmin: `docker compose --profile tools up -d` → http://localhost:3014
- WP-CLI: `docker compose --profile cli run --rm wpcli wp --info`

Следующий этап: **B1** — pixel-perfect оболочка и Customizer реквизитов (`docs/PROJECT_SPEC.md` §4).

---

# Этап B1

# Этап B1 — каркас темы

Токены и типографика как на Next, шапка/подвал, Customizer реквизитов, слот CURCY, фрагмент корзины.

## Сборка CSS темы

```bash
npm run theme:css        # один раз
npm run theme:css:watch  # при правках PHP / src/input.css
```

Из каталога темы: `cd wp-content/themes/lisay-margarita && npm run build`.

## Customizer

**Внешний вид → Настроить → Реквизиты и контакты** — ФИО, статус, УНП, адрес, email, Telegram, Instagram (подвал).

## Меню

- `primary` — шапка (и мобильное меню)
- `footer` — зарезервировано

## Следующий шаг (B2–B3)

- Блог: `home.php`, `single.php`
- Woo: `archive-product.php`, `single-product.php`, checkout layout

---

# Этап B2

# Этап B2 — блог (Gutenberg)

Шаблоны как на Next `/blog` и `/blog/[slug]`.

## Шаблоны темы

| Файл | Назначение |
|------|------------|
| `home.php` | Лента записей (страница «Блог» в настройках чтения) |
| `archive.php` | Рубрики, метки, автор, даты |
| `single.php` | Статья: `lisay-prose`, блок «Похожие записи» |
| `page.php` | Юр- и инфостраницы (без изменений B1) |

## Сид и настройки

`scripts/wp/seed-posts.php` (входит в `npm run wp:bootstrap`):

- страницы **Главная** (`/`) + **Блог** (`/blog/`);
- `show_on_front = page`, демо-посты из макета Next;
- рубрика «Заметки».

Повторный bootstrap обновляет тексты постов по slug.

## Проверка локально

```bash
npm run wp:bootstrap   # если ещё не гоняли после B2
npm run theme:css      # при правках @source в Tailwind
```

- http://localhost:3013/blog/
- любой slug, напр. `/chto-takoe-nastoyashchest/`

## Дальше — B3

Woo: `archive-product.php`, `single-product.php`, checkout в две колонки.

---

# Этап B3

# Этап B3 — витрина WooCommerce

## Шаблоны

| Файл | Назначение |
|------|------------|
| `woocommerce/archive-product.php` | Каталог «Оракул», сетка 1 / 2 / 3 |
| `woocommerce/content-product.php` | Карточка как на Next |
| `woocommerce/single-product.php` | Обёртка товара |
| `woocommerce/content-single-product.php` | Галерея + summary |
| `woocommerce/checkout/form-checkout.php` | Две колонки: форма \| заказ |

## Стили

Woo default CSS отключён (`woocommerce_enqueue_styles`); сетка и кнопки — в `src/input.css` → `npm run theme:css`.

Поле «Компания» скрыто на checkout (B2C).

## Не в этом коммите

- WebPay (тестовые ключи)
- Belpost на checkout (B4)
- Pixel-perfect mobile hero как на Next (можно донастроить)

## Проверка

- http://localhost:3013/shop/
- товар из сида → «В корзину»
- http://localhost:3013/checkout/

---

# Next ↔ WP parity checklist

Сверка макета Next (фаза A) с темой `lisay-margarita`.

| Маршрут Next | WP | Статус |
|--------------|-----|--------|
| `/` | `front-page.php` + home sections | hero, about, oracle (WebGL smoke), mission hover, expand image, FAQ |
| `/catalog` | `/shop/` `archive-product.php` | сетка карточек |
| `/catalog/[slug]` | product permalink | layout Next (mobile bar, sticky aside, gallery) |
| `/blog` | `/blog/` | B2 |
| `/contacts` | `page-contacts.php` | rose gradient + AnimatedSmoke + cards |
| `/delivery`, legal | `page.php` + prose | контент из WP / seed |
| `/cart`, `/checkout` | Woo cart/checkout | кастомные `cart.php`, `form-checkout.php`, thank you |

**Шапка:** корзина — бордовая кнопка «Корзина» + счётчик; контакты — прозрачная над тёмным фоном.

**Дым:** `assets/js/animated-smoke.js` (порт с `animated-smoke.tsx`); пересборка: `node scripts/build-animated-smoke.mjs`.

**Добавлено после 12ca9fb:** dock мессенджеров, cookie-баннер, lightbox галереи, specs + FAQ на товаре оракула (`_lisay_specs` через `npm run wp:bootstrap`).

**Доп.:** mobile hero compact bar + share/lightbox; specs/FAQ на мобиле.

**Опционально:** полная галерея оракула (все фото из Next) в seed; overlay-меню в шапке как в Next.

---

# Фаза B — что осталось после parity витрины

## Сделано в этой итерации (Next ↔ WP)

- `/shop/` — заголовок «Оракул», только 3 товара каталога, карточки как в Next
- `/cart/` — пустая/заполненная корзина, compact bar, блок оракула
- `/checkout/` — двухколоночный layout, «Ваш заказ», thank you
- Товар — mobile gallery (omit first), цены `lisay_format_price`

## B4 — интеграции

- [x] Плагин `lisay-belpost-world` + зоны доставки в bootstrap (трек в заказе — в плагине)
- [ ] WebPay (живой шлюз вместо дефолтного Woo)
- [ ] Mailpit / SMTP для писем заказа
- [ ] CURCY / мультивалюта (если нужна на проде)

## Parity / UX (мелкое)

- [ ] ProductSpecs с auto-collapse в sticky-колонке (как Next `product-specs.tsx`)
- [ ] Checkout: `PhoneInput`, `MenuSelect`, подсказки индекса BY (`PostalSuggestInput` + JSON)
- [ ] Checkout: «Копировать данные заказа» на thank you
- [ ] Шапка: fullscreen mobile menu как в Next
- [ ] Полная галерея оракула в seed (все AVIF из Next)
- [ ] Legal/delivery: сверить тексты со страницами Next (`/delivery`, consent…)
- [ ] Страницы услуг из seed (сессии) — скрыты с витрины; решить, нужны ли в WP

## Инфра / процесс

- [ ] `npm run wp:bootstrap` на стенде после pull
- [ ] Preview клиента (Vercel A) vs Docker B — зафиксировать в README
- [ ] Push коммитов на `origin` по команде

## Проверить руками на `:3013`

1. `/shop/` — 3 карточки, hover, цены BYN  
2. Товар — lightbox, specs, FAQ, mobile hero  
3. Корзина — qty ±, compact bar на узкой колонке  
4. Checkout — черновик в localStorage, заказ → thank you  
5. Cookie bar + dock не перекрывают `product-buy-bar` / cart bar

---

# Figma typography changelog

# Figma typography + variables changelog

**File:** [Untitled](https://www.figma.com/design/4SHDnghz9bCnze6kbA4Rmt/) (`4SHDnghz9bCnze6kbA4Rmt`)  
**Date:** 2026-03-03  
**Scope:** foundations only — `primitives` + `themes` + `responsive`, Text Styles, Grid Style, Typography page. No product screens / components.

## Font tokens

| Item | Value |
|------|--------|
| Family (requested / site) | Inter Tight (Next.js `--font-body` / `--font-display`) |
| Family in Figma | **Inter** (Inter Tight unavailable in Figma font list) |
| Serif meta | Cormorant Garamond (`font/meta/font-family/serif`) — decorative; role styles bind **sans** |
| Modes | `desktop` → `laptop` → `tablet` → `mobile` (default = desktop) |
| Scale | Eskviz product table from `figma-fonts.md`; display/headings step down on tablet/mobile |

## Text styles

Leaf names (no `/` folders):  
`display-1`, `h1`–`h5`, `subtitle-1`–`subtitle-4`, `body-1`–`body-3`, `button-1`–`button-2`, `caption-1`–`caption-3`, `overline`.

Each style bound: `fontSize`, `lineHeight`, `letterSpacing`, `paragraphSpacing`, `fontFamily`, `fontWeight` → `responsive/font/<role>/<style>/*`.

## Collections

| Collection | Modes | Vars |
|------------|-------|------|
| `primitives` | Default | 240 (scopes `[]`, hiddenFromPublishing) |
| `themes` | Light, Dark | 59 (bg/text/icon/border/feedback/effects/focus/button) |
| `responsive` | desktop, laptop, tablet, mobile | 154 (breakpoint, grid, space/radius overrides, font) |

### Brand (primary) — user palette → `primitives/brand/*`

| Step | Hex |
|------|-----|
| 50 | `#faf6f6` |
| 100 | `#f5eeee` |
| 200 | `#ecdfe0` |
| 300 | `#dcc5c6` |
| 400 | `#c7a5a7` |
| 500 | `#a77479` |
| 600 | `#98666d` |
| 700 | `#7e525a` |
| 800 | `#6a474e` |
| 900 | `#5c3f46` |
| 950 | `#312024` |

Neutral warm scale derived from site `--paper` / `--ink` / `--muted`. Feedback: Tailwind-like success / warning / error. Transparent white/black/neutral alpha ramps included.

Accent mapping (themes): Light accent ← `brand/700`, Dark accent ← `brand/400` (CTA closer to site `--accent` `#874b4a` ≈ between 600–700).

## Grid

- Tokens: `responsive/grid/{count,gutter,margin,width,type,color}`
- Style: **`grid-columns`** (bound count / gutter / offset)

## CSS ↔ Figma mapping

Site today uses legacy CSS vars (`--paper`, `--ink`, `--accent`, …), **not** Eskviz `--color-*` / `--font-*` yet.

| Site / intent | Figma / future CSS |
|---------------|--------------------|
| `--paper` / `--background` | `themes/bg/elevated` → `var(--color-bg-elevated)` |
| `--paper-soft` / `--wash` | `themes/bg/default` / `bg/muted` |
| `--ink` | `themes/text/primary` |
| `--ink-soft` / `--muted` | `themes/text/secondary` / `text/muted` |
| `--line` | `themes/border/default` |
| `--accent` / `--bordeaux` | `themes/bg/accent`, `text/accent` ← `brand/700` |
| `--bordeaux-soft` | `brand/500` `#a77479` |
| `--font-body` / Inter Tight | `font/meta/font-family/sans` = Inter in Figma |
| `--font-serif` / Cormorant | `font/meta/font-family/serif` |
| Type scale classes (`.type-display`, …) | leaf Text Styles + `responsive/font/**` |

## Migration notes

1. Phase A Next UI still on ad-hoc CSS — parity with Figma tokens is a follow-up in `globals.css`.
2. Inter Tight → document Inter in Figma; swap if Inter Tight is later installed in org fonts.
3. Lucide icons: `themes/icon/*` and `button/*/icon` scoped `STROKE_COLOR` only.
4. Status-01…04 palette groups not created (optional); can add via palettes prompt.
5. `ALL_SCOPES` count = 0 on all collections after audit.

## Pages

- `Cover` (ex Page 1)
- `Typography` — specimens via Text Styles


---

# Правила проекта (Cursor)

---
description: Lisay Margarita — фазы A/B, канон PROJECT_SPEC
alwaysApply: true
---

# Лисай Маргарита

Канон: `docs/PROJECT_SPEC.md`. Плагины: `docs/DEPENDENCIES.md`. Старый `docs/TZ.md` — stub.

## Фазы

- **A (сейчас):** Next.js порт `3012` + Vercel preview для согласования с клиентом. Корзина/оплата — мок. Без живого WebPay/Belpost/SMTP на Next.
- **B (после согласования):** WordPress + WooCommerce на Docker `3013`; тема `lisay-margarita`; плагин `lisay-belpost-world`; WebPay; CURCY free.
- Текущий UI Next — черновик. Motion — после дизайна. Не пилить Этапы B1–B4 без явного запроса, пока идёт фаза A.

## Git / секреты

- В git: тема и свой Belpost-плагин. Ядро WP, Woo, WebPay, CURCY, SEO — не коммитить.
- Секреты не в репозитории. LocalWP не использовать как основной стенд.
