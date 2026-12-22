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