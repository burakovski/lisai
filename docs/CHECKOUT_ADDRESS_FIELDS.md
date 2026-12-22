# Checkout — адрес отправления (правила полей)

Секция «Адрес для отправления» на `/checkout` (Next) и Woo `billing_*` (WP). **Не смешивать** с модалкой контактов (`message`, `email_or_phone`).

| Поле | Уже есть | Дополнительно / сохранить |
|------|----------|---------------------------|
| **Страна** | `MenuSelect`, обязательный выбор | Без текстовой маски; смена страны сбрасывает индекс и регион (не BY) |
| **Город** | BY: `PostalSuggestInput` + `/api/by-places`; индекс → автозаполнение | BY: ввод без Title Case (названия с «г.»); валидация ≥2, буквы/цифры/`.'`; RU/OTHER: `formatPersonName` + `validatePlaceName` |
| **Индекс** | `formatPostalCode`, `validatePostalCode` (BY `2\d{5}`) | **Не менять**; BY — подсказки из lookup |
| **Область** | BY: список `BY_REGIONS` | BY: значение только из списка; RU/OTHER: текст как город |
| **Улица, дом** | Обязательное поле | ≥3 символа, **без** Title Case и правила двух букв |
| **Кв. / офис** | Необязательное | Без валидации |

Получатель (вне этой сетки): имя/фамилия — `formatPersonName` / `validatePersonName`; телефон — `PhoneInput`; email — `formatEmail` / `validateEmail`.

Код: `src/lib/checkout-validation.ts`, `src/app/checkout/page.tsx`.