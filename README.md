# Лисай Маргарита

Витрина и блог бренда Лисай Маргарита.  
**ТЗ:** [`docs/PROJECT_SPEC.md`](./docs/PROJECT_SPEC.md) · [на GitHub](https://github.com/burakovski/lisai/blob/main/docs/PROJECT_SPEC.md)  
**Реализация сейчас:** [`docs/CURRENT_IMPLEMENTATION.md`](./docs/CURRENT_IMPLEMENTATION.md) · плагины: [`docs/DEPENDENCIES.md`](./docs/DEPENDENCIES.md).

## Две фазы

| Фаза | Что | Зачем |
|------|-----|--------|
| **A** | Next.js → демо на **Vercel free** | Согласование IA/дизайна (опционально) |
| **B (приоритет)** | WordPress + WooCommerce + тема + Belpost | **Прод:** WebPay, доставка, блог, кабинет |

Прод — **WP + Woo**, не headless Next. Next — черновик; motion — по запросу. **`wp:bootstrap` только локально**, не на проде после сдачи клиенту (см. `docs/B0.md`).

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
