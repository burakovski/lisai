# Лисай Маргарита — документ 1 из 2: Техническое задание

**Собрано:** 22.12.2026

Репозиторий: https://github.com/burakovski/lisai

---



# ТЕХНИЧЕСКОЕ ЗАДАНИЕ: Проект `lisay-margarita`

Каноническое ТЗ. Остальные docs (старый `TZ.md`, краткие README) ссылаются сюда.

**Бренд:** Лисай Маргарита — возвращение к источнику любви.  
**Контакт заказчика:** Ирина, +375 44 546-53-50.  
**Бриф:** Google Sheets «Eskviz-бриф на разработку сайта» (ответ от 15.11.2026).  
**Продавец:** самозанятый в Республике Беларусь, плательщик НПД; отправка заказов по РБ и миру.

---

## 0. Зафиксированные решения

| Решение | Значение |
|--------|----------|
| Порядок работ | **Фаза A** → согласование на Next/Vercel → **Фаза B** → WordPress + WooCommerce |
| Демо клиенту до домена | Next.js на бесплатном Vercel (`*.vercel.app`) |
| Прод | WordPress 7.x + WooCommerce + кастомная тема + бесплатные/официальные плагины |
| Текущий Next UI | Черновик; структура ещё не согласована |
| Motion | После правок дизайна на фазе A; не в первой итерации витрины |
| Оплата (прод) | Официальный модуль **WebPay** (+ резерв Direct bank transfer) |
| Валюта (прод) | Слот в шапке + **CURCY – WooCommerce Multi Currency** (free) |
| Доставка | Плагин `lisay-belpost-world`: весовые тарифы по зонам + трек + email (**не** прямое API Белпочты без договора юрлица/ИП) |
| Локальный WP | Docker `http://localhost:3013` (**не** LocalWP) |
| Git | В репо только тема и свой плагин; ядро WP / Woo / WebPay / CURCY / SEO — в Docker-томе / на хостинге |

```mermaid
flowchart LR
  phaseA[PhaseA_Next_Vercel]
  approve[Client_approval]
  phaseB[PhaseB_WP_Woo]
  phaseA --> approve --> phaseB
```

---

## 1. Цели продукта

1. Витрина услуг и товаров (каталог, карточка, корзина, checkout).
2. Онлайн-оплата через WebPay (прод).
3. Доставка физических заказов Белпочтой (РБ и мир) с тарифами по весу и трек-номером.
4. Авторский блог (SEO и контент).
5. Личный кабинет: заказы, адреса, загрузки электронных товаров.
6. Реквизиты самозанятого (НПД) в подвале, редактируемые из админки.

---

## 2. Фаза A — Next.js (согласование с клиентом)

### 2.1. Стек и запуск

- Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript.
- Локально: `npm run dev` → **http://localhost:3012** (закладка: «Лисай Маргарита local (макет)»).
- Публичное демо: деплой на **Vercel free** до покупки домена.

### 2.2. Страницы-минимум

| Путь | Назначение |
|------|------------|
| `/` | Главная |
| `/catalog` | Каталог |
| `/catalog/[slug]` | Карточка |
| `/prices` | Цены |
| `/blog`, `/blog/[slug]` | Блог |
| `/delivery` | Доставка и оплата (информативно: WebPay, Белпочта) |
| `/contacts` | Контакты |
| `/cart` | Корзина (мок UX) |
| `/account` | Заглушка («в проде — Woo My Account») |

Контент демо: `src/data/` (products, posts, site).

### 2.3. Правила фазы A

- Корзина и «оплата» — **мок**; без платёжного API, auth и SMTP.
- Тексты про WebPay / Белпочту — информационные, не рабочие интеграции.
- Не дублировать бизнес-логику Woo на Next.
- Motion: после согласования структуры/визуала; уважать `prefers-reduced-motion`.
- После утверждения дизайна — итерации UI + motion на Next, затем порт в тему (фаза B).

### 2.4. Приёмка фазы A

- [ ] Сайт открывается по ссылке Vercel.
- [ ] Клиент согласовал информационную архитектуру / набор экранов.
- [ ] (Позже) Клиент согласовал визуал и motion-итерацию.

---

## 3. Фаза B — WordPress + WooCommerce (продакшен)

### 3.1. Инфраструктура и Git

- Образ: **`wordpress:7.2.0-php8.2-apache`** (локально), MariaDB, `healthcheck` БД, секреты через `.env` (шаблон `.env.wp.example`). Ядро в томе обновляется через `npm run wp:bootstrap` (`wp core update`).
- Порт WP: **3013**. phpMyAdmin — опционально (`--profile tools`).
- Named volume для ядра (`wp_data`); в git **не** коммитить ядро и плагины wordpress.org.
- **Проброс volumes:**
  - `wp-content/themes/lisay-margarita/`
  - `wp-content/plugins/lisay-belpost-world/` (с этапа доставки)
- На этапе Belpost: контейнер **Mailpit** (порты `8025` UI, `1025` SMTP). При `WP_DEBUG === true` — `phpmailer_init` → SMTP `mailpit:1025` без авторизации.
- Префиксы PHP: тема `lisay_`, text-domain `lisay-margarita`; плагин `lisay_belpost_`.
- Стандарты: WordPress Coding Standards; WooCommerce **HPOS**; вывод через `esc_html` / `esc_attr` / `esc_url`; вход через `sanitize_*`. Без правок ядра WP и файлов плагина WooCommerce.

### 3.2. Карта URL Next → WP

| Next (фаза A) | Прод (фаза B) |
|---------------|---------------|
| `/` | `front-page.php` |
| `/catalog`, `/catalog/[slug]` | Woo shop + `single-product` |
| `/prices` | страница WP и/или архив товаров |
| `/blog`, `/blog/[slug]` | `home.php` / `single.php` |
| `/delivery` | страница «Доставка и оплата» |
| `/contacts` | страница + форма |
| `/cart` | Woo Cart → Checkout |
| `/account` | Woo My Account |

---

## 4. Этап B1 — Каркас темы `lisay-margarita`

### 4.1. `functions.php` и стили

Подключить supports: `title-tag`, `post-thumbnails`, `woocommerce`, `wc-product-gallery-zoom`, `wc-product-gallery-lightbox`, `wc-product-gallery-slider`, `wp-block-styles`, `align-wide`, `responsive-embeds`.

Меню: `primary` (шапка), `footer` (подвал).

**Tailwind на хост-машине** (не Vite-прокси на 3013):

```bash
# из wp-content/themes/lisay-margarita/
tailwindcss -i ./src/input.css -o ./assets/css/main.css --watch
```

Плагин: `@tailwindcss/typography`. Подключение CSS через `wp_enqueue_style` с версией по `filemtime()`.

### 4.2. Шапка и подвал

**Шапка:** бренд, меню (Магазин, Блог, Доставка и оплата, Контакты), иконка корзины с AJAX-счётчиком (`woocommerce_add_to_cart_fragments`), слот под виджет **CURCY**.

**Подвал:**

- Реквизиты самозанятого через **Customizer**: ФИО, УНП, email/мессенджер.
- Ссылки: Публичная оферта, Политика конфиденциальности, Условия доставки и возврата.
- Иконки: WebPay, Visa, Mastercard, БЕЛКАРТ.

---

## 5. Этап B2 — Блог (Gutenberg)

- `home.php`, `archive.php`: сетка (превью, дата, рубрика, заголовок, excerpt, «Читать далее») + пагинация.
- `single.php`: `the_content()` в обёртке `prose prose-lg max-w-none` (Typography); блок «Похожие записи» из текущей рубрики.
- `page.php`: юр- и инфостраницы (оферта, доставка и оплата).

---

## 6. Этап B3 — Витрина WooCommerce

### 6.1. Шаблоны

- `woocommerce/archive-product.php`: сетка 1 / 2 / 3–4 колонки; категории; сортировка.
- `woocommerce/single-product.php`: слева галерея (zoom/lightbox), справа название, цена, краткое описание, вариации, «В корзину», вкладки описания.

### 6.2. Checkout и оплата

- Международные поля адреса Woo (страна, индекс, регион, город, адрес, имя, фамилия, телефон, email). Скрыть «Название компании» для B2C.
- Макет: две колонки (форма + доставка/оплата | состав заказа и итог).
- **WebPay** (тариф для самозанятых/НПД): успешная оплата → статус заказа `processing`.
- Резерв: Direct bank transfer.

### 6.3. Типы товаров

| Тип | Woo | Доставка |
|-----|-----|----------|
| Услуги / сессии | `virtual` | нет |
| Электронный сертификат | `virtual` + `downloadable` | нет (файл после оплаты) |
| Физический (печатный сертификат и т.п.) | обычный | `lisay_belpost_world` |

Валюта витрины по умолчанию: **BYN**. Зарубежные покупатели — CURCY.

---

## 7. Этап B4 — Плагин `lisay-belpost-world`

**Название:** Lisay Belpost World Shipping & Tracking.  
**Путь:** `wp-content/plugins/lisay-belpost-world/`.

Прямое API Белпочты не используем (нужен договор юрлица/ИП). Расчёт — весовые тарифы по зонам Woo; трек — ручной ввод + ссылка на сайт Белпочты (точный URL трекинга зафиксировать при реализации).

### 7.1. Метод доставки `Lisay_Belpost_World_Shipping`

- ID: `lisay_belpost_world`.
- Поддержка shipping-zones и instance-settings.
- Зоны (пример, настраивает админ): Беларусь; Россия и ЕАЭС; Европа; Остальной мир.

**Поля экземпляра:**

1. `title` — по умолчанию «Доставка Белпочтой (с трек-номером)».
2. `packaging_weight` — вес упаковки, г (по умолчанию `50`).
3. `rate_table` — textarea, строки `макс_вес_г:цена_BYN` (например `100:12.00`, `250:18.50`, …).
4. `extra_step_weight` — шаг сверх макс. веса, г (по умолчанию `500`).
5. `extra_step_price` — доплата BYN за шаг; `0` — метод скрыть при превышении макс. веса.
6. `free_shipping_min` — порог бесплатной доставки BYN; `0` — выкл.

**`calculate_shipping`:**

1. Вес товаров → граммы (с учётом `kg`/`g` магазина) + `packaging_weight`.
2. Если `free_shipping_min > 0` и сумма корзины ≥ порога → стоимость `0`.
3. Иначе — минимальный порог в `rate_table`, где вес ≥ итогового.
4. Сверх макс. порога: при `extra_step_price > 0` добавить `ceil((вес - макс) / extra_step_weight) * extra_step_price`; при `0` — не показывать метод.

### 7.2. Трек-номера и письма

- Mailpit на этапе разработки плагина (см. §3.1).
- Метабокс заказа (HPOS: `wc_get_page_screen_id('shop-order')`): поле `_lisay_belpost_tracking`; чекбокс «Completed + отправить трек клиенту».
- При сохранении: `update_meta_data`; ссылка отслеживания на belpost.by (формат URL — при реализации); при чекбоксе — `WC()->mailer()`, статус `completed`.
- Показ трека: `woocommerce_order_details_after_order_table` + письмо о завершении заказа.

---

## 8. Плагины (не коммитить)

| Плагин | Назначение |
|--------|------------|
| WooCommerce | Магазин |
| WebPay (официальный) | Оплата |
| CURCY – WooCommerce Multi Currency (free) | Валюта в шапке |
| Rank Math **или** Yoast SEO (free) | SEO (один) |
| Contact Form 7 + Flamingo **или** свой handler | Контакты |
| `lisay-belpost-world` (свой, в git) | Доставка + трек |

Кэш: совместимость с LiteSpeed Cache / WP Super Cache (не обязателен в git).

---

## 9. Вне скоупа / запреты

- Elementor / page builders как основа темы.
- Платные must-have плагины без согласования.
- Секреты API в git.
- Прямое API Белпочты без договора.
- LocalWP как основной стенд.
- Живые платежи и SMTP на Next / Vercel.
- Правки ядра WP или vendor-файлов WooCommerce.

---

## 10. Roadmap

| # | Фаза | Работа |
|---|------|--------|
| A1 | A | Структура Next + демо-контент под согласование IA |
| A2 | A | Дизайн + motion на Next; Vercel preview |
| A3 | A | Согласование клиентом |
| B0 | B | Docker WP, Woo, активация темы, юрстраницы-заглушки |
| B1 | B | Каркас темы + Tailwind + Customizer |
| B2 | B | Шаблоны блога |
| B3 | B | Шаблоны Woo + checkout; WebPay test |
| B4 | B | `lisay-belpost-world` + Mailpit |
| B5 | B | CURCY, SEO, контент заказчика, хостинг, домен |

**Сейчас приоритет: A1 → A2 → A3.** Этапы B не раздувать до согласования экранов, если нет явного запроса.

---

## 11. Критерии приёмки

### Фаза A

- [ ] Preview на Vercel
- [ ] Согласованы экраны / IA
- [ ] (Опционально позже) согласован визуал и motion

### Фаза B

- [ ] Каталог и карточка из Woo
- [ ] Cart → Checkout → тестовая оплата WebPay → `processing`
- [ ] Физический товар: метод Belpost, адрес, расчёт по весу
- [ ] Трек в заказе + письмо (проверка в Mailpit локально)
- [ ] Virtual / downloadable без доставки
- [ ] Блог: новая запись из админки видна на сайте
- [ ] My Account: заказы, адрес, загрузки
- [ ] Реквизиты НПД в Customizer отображаются в подвале
- [ ] Обязательные плагины — по §8 (free / официальные)

---

## 12. Промпты для Cursor (фаза B, после согласования)

Использовать `@docs/PROJECT_SPEC.md`.

1. **Каркас темы:** «Реализуй Этап B1 (§4): структура темы, Tailwind + Typography, functions/header/footer, Customizer реквизитов НПД.»
2. **Блог:** «Реализуй Этап B2 (§5): home, archive, single, page + Typography.»
3. **Магазин:** «Реализуй Этап B3 (§6): archive-product, single-product, двухколоночный checkout.»
4. **Belpost:** «Реализуй Этап B4 (§7): плагин lisay-belpost-world + Mailpit в docker-compose.»


---

# Приложение А. Зависимости и плагины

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
