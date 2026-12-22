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