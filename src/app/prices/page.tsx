import type { Metadata } from "next";
import Link from "next/link";
import { formatPrice, products } from "@/data/products";
import { oracleCatalogHref } from "@/lib/catalog-url";

export const metadata: Metadata = {
  title: "Цены",
  description: "Актуальные цены на услуги Лисай Маргариты.",
};

export default function PricesPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
      <p className="type-eyebrow text-[color:var(--muted)]">
        Цены
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Прайс
      </h1>
      <p className="mt-4 max-w-2xl text-[color:var(--ink-soft)]">
        Стоимость указана в белорусских рублях. Для международных клиентов
        возможна оплата в другой валюте — уточните при записи.
      </p>

      <div className="mt-12 divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
        {products.map((product) => (
          <div
            key={product.slug}
            className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <Link
                href={`/catalog/${product.slug}`}
                className="type-title text-[clamp(1.35rem,2vw,1.75rem)] text-[color:var(--ink)] hover:text-[color:var(--bordeaux)]"
              >
                {product.title}
              </Link>
              <p className="mt-1 text-sm text-[color:var(--muted)]">
                {product.duration} · {product.format}
              </p>
            </div>
            <p className="text-xl text-[color:var(--bordeaux)]">
              {formatPrice(product.price, product.currency)}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-[color:var(--muted)]">
        Готовы выбрать? Перейдите в{" "}
        <Link href={oracleCatalogHref} className="text-[color:var(--bordeaux)] underline">
          оракул
        </Link>{" "}
        или{" "}
        <Link href="/cart" className="text-[color:var(--bordeaux)] underline">
          корзину
        </Link>
        .
      </p>
    </div>
  );
}
