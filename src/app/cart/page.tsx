"use client";

import Link from "next/link";
import { formatPrice } from "@/data/products";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { lines, total, setQty, remove, clear } = useCart();

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
      <p className="type-eyebrow text-[color:var(--muted)]">
        Покупка
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Корзина
      </h1>

      {lines.length === 0 ? (
        <div className="mt-12 rounded-[1.5rem] bg-[color:var(--wash)]/70 p-8">
          <p className="text-[color:var(--ink-soft)]">Корзина пока пуста.</p>
          <Link
            href="/catalog"
            className="mt-5 inline-flex rounded-full bg-[color:var(--bordeaux)] px-5 py-3 text-sm text-[color:var(--paper)]"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-10 divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
            {lines.map((line) => (
              <li
                key={line.slug}
                className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <Link
                    href={`/catalog/${line.slug}`}
                    className="type-title text-[clamp(1.35rem,2vw,1.75rem)] text-[color:var(--ink)] hover:text-[color:var(--bordeaux)]"
                  >
                    {line.product.title}
                  </Link>
                  <p className="mt-1 text-sm text-[color:var(--muted)]">
                    {formatPrice(line.product.price, line.product.currency)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm text-[color:var(--muted)]">
                    Кол-во
                    <input
                      type="number"
                      min={1}
                      value={line.qty}
                      onChange={(e) =>
                        setQty(line.slug, Number(e.target.value) || 1)
                      }
                      className="w-16 rounded-lg border border-[color:var(--line)] bg-[color:var(--paper)] px-2 py-1.5 text-[color:var(--ink)]"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => remove(line.slug)}
                    className="text-sm text-[color:var(--bordeaux)] underline-offset-4 hover:underline"
                  >
                    Убрать
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
              Итого: {formatPrice(total, "BYN")}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={clear}
                className="rounded-full border border-[color:var(--line)] px-5 py-3 text-sm"
              >
                Очистить
              </button>
              <button
                type="button"
                className="rounded-full bg-[color:var(--bordeaux)] px-5 py-3 text-sm text-[color:var(--paper)] hover:bg-[color:var(--scarlet)]"
              >
                К оформлению (Woo Checkout)
              </button>
            </div>
          </div>
          {lines.some((l) => l.product.needsShipping) && (
            <p className="mt-4 rounded-2xl bg-[color:var(--wash)]/80 px-4 py-3 text-sm text-[color:var(--ink-soft)]">
              В заказе есть физический товар — на checkout будет доставка{" "}
              <strong>Белпочтой</strong> (адрес обязателен).
            </p>
          )}
          <p className="mt-4 text-sm text-[color:var(--muted)]">
            Макет корзины. В проде: WooCommerce Cart → Checkout → оплата через
            API-шлюз. Пока можно{" "}
            <Link href="/contacts" className="text-[color:var(--bordeaux)] underline">
              написать нам
            </Link>
            .
          </p>
        </>
      )}
    </div>
  );
}
