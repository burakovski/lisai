import type { Metadata } from "next";
import Link from "next/link";
import { oracleCatalogHref } from "@/lib/catalog-url";

export const metadata: Metadata = {
  title: "Личный кабинет",
  description:
    "Кабинет клиента — в проде WooCommerce My Account: заказы, адреса Белпочты, загрузки.",
};

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="type-eyebrow text-[color:var(--muted)]">
        Аккаунт
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Личный кабинет
      </h1>
      <div className="mt-10 rounded-[1.5rem] bg-[color:var(--wash)]/70 p-8">
        <p className="text-[color:var(--ink-soft)] leading-relaxed">
          В продакшене это{" "}
          <strong>WooCommerce → Мой аккаунт</strong>: вход/регистрация, история
          заказов, адреса для Белпочты, скачивание электронных сертификатов после
          оплаты.
        </p>
        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-[color:var(--muted)]">
          <li>Заказы и статусы оплаты (шлюз API)</li>
          <li>Адрес доставки Белпочтой</li>
          <li>Файлы downloadable-товаров</li>
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full bg-[color:var(--bordeaux)] px-5 py-3 text-sm text-[color:var(--paper)] opacity-70"
            disabled
          >
            Войти (на WP)
          </button>
          <Link
            href={oracleCatalogHref}
            className="rounded-full border border-[color:var(--line)] px-5 py-3 text-sm text-[color:var(--ink)]"
          >
            К каталогу
          </Link>
        </div>
      </div>
    </div>
  );
}
