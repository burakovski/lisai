"use client";

import Link from "next/link";
import { formatPrice } from "@/data/products";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { lines, total, setQty, remove, clear } = useCart();

  return (
    <div className="mx-auto w-full max-w-[1100px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <h1 className="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Корзина
      </h1>

      {lines.length === 0 ? (
        <div className="mt-12 border border-[color:var(--line)] bg-[color:var(--paper-soft)] p-8 md:p-10">
          <p className="text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
            Корзина пока пуста.
          </p>
          <Link
            href="/catalog"
            className="ripple-rect ripple-rect--on-dark type-nav mt-6 inline-flex items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white"
          >
            <span className="relative z-[1] whitespace-nowrap">
              Перейти в каталог
            </span>
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-12 divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
            {lines.map((line) => (
              <li
                key={line.slug}
                className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <Link
                    href={`/catalog/${line.slug}`}
                    className="type-title text-[clamp(1.35rem,2vw,1.75rem)] text-[color:var(--ink)] transition hover:opacity-70"
                  >
                    {line.product.title}
                  </Link>
                  <p className="mt-2 text-[0.95rem] text-[color:var(--muted)]">
                    {formatPrice(line.product.price, line.product.currency)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
                    Кол-во
                    <input
                      type="number"
                      min={1}
                      value={line.qty}
                      onChange={(e) =>
                        setQty(line.slug, Number(e.target.value) || 1)
                      }
                      className="w-16 border border-[color:var(--line)] bg-[color:var(--paper)] px-2 py-2 text-[color:var(--ink)] outline-none focus:border-[color:var(--ink)]"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => remove(line.slug)}
                    className="text-[0.95rem] text-[color:var(--accent)] underline-offset-2 transition hover:underline"
                  >
                    Убрать
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
              Итого: {formatPrice(total, "BYN")}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={clear}
                className="ripple-rect type-nav inline-flex items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]"
              >
                <span className="relative z-[1] whitespace-nowrap">Очистить</span>
              </button>
              <button
                type="button"
                className="ripple-rect ripple-rect--on-dark type-nav inline-flex items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white"
              >
                <span className="relative z-[1] whitespace-nowrap">
                  К оформлению
                </span>
              </button>
            </div>
          </div>
          {lines.some((l) => l.product.needsShipping) && (
            <p className="mt-6 border border-[color:var(--line)] bg-[color:var(--paper-soft)] px-5 py-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)]">
              В заказе есть физический товар — на checkout будет доставка{" "}
              <strong className="text-[color:var(--ink)]">Белпочтой</strong>{" "}
              (адрес обязателен).
            </p>
          )}
          <p className="mt-4 text-[0.95rem] text-[color:var(--muted)]">
            Макет корзины. В проде: WooCommerce Cart → Checkout → WEBPAY. Пока
            можно{" "}
            <Link
              href="/contacts"
              className="text-[color:var(--accent)] underline underline-offset-2"
            >
              написать нам
            </Link>
            .
          </p>
        </>
      )}
    </div>
  );
}
