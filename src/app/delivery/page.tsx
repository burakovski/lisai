import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Доставка и оплата",
  description:
    "Оплата через платёжный шлюз WooCommerce и доставка Белпочтой по Беларуси.",
};

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="type-eyebrow text-[color:var(--muted)]">
        Сервис
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Доставка и оплата
      </h1>

      <div className="mt-12 space-y-10 text-[color:var(--ink-soft)] leading-relaxed">
        <section>
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
            Онлайн-услуги
          </h2>
          <p className="mt-3">
            Сессии и практики — виртуальные товары WooCommerce: доставка не
            нужна. После оплаты приходит подтверждение и связь в WhatsApp или
            Telegram.
          </p>
        </section>

        <section>
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
            Электронные материалы
          </h2>
          <p className="mt-3">
            Подарочные сертификаты в PDF и сопроводительные файлы — downloadable
            в Woo: ссылка на e-mail сразу после успешной оплаты.
          </p>
        </section>

        <section>
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
            Белпочта
          </h2>
          <p className="mt-3">
            Физические заказы (печатный сертификат и другие отправления по
            Беларуси) доставляет <strong>Белпочта</strong>. В оформлении заказа
            выбирается метод доставки «Белпочта», указывается адрес. Сроки и
            тариф — по зоне доставки WooCommerce; трек-номер появится в заказе
            и письме, когда отправление передано в службу (API Белпочты
            подключается отдельно).
          </p>
        </section>

        <section>
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
            Оплата
          </h2>
          <p className="mt-3">
            Оплата на сайте — через{" "}
            <strong>WooCommerce Checkout</strong> и платёжный плагин с API
            (bePaid / WebPay / ЕРИП — по выбору при подключении). Карта и другие
            способы шлюза доступны на шаге оформления. Резерв: оплата по счёту
            через менеджера.
          </p>
          <p className="mt-3">
            Этот экран — макет. Живые ключи API и касса работают только на
            WordPress-стенде.
          </p>
          <p className="mt-3">
            Вопросы:{" "}
            <Link
              href="/contacts"
              className="text-[color:var(--bordeaux)] underline"
            >
              контакты
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
            Возврат
          </h2>
          <p className="mt-3">
            Перенос сессии — напишите заранее. Возврат зависит от формата и
            согласуется индивидуально; для почтовых отправлений — по правилам
            Белпочты и оферты.
          </p>
        </section>
      </div>
    </div>
  );
}
