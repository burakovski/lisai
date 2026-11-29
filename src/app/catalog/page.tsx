import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Каталог",
  description: "Услуги, практики и подарочные сертификаты Лисай Маргариты.",
};

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      <p className="type-eyebrow text-[color:var(--muted)]">
        Каталог
      </p>
      <h1 className="mt-3 type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Каталог
      </h1>
      <p className="mt-4 max-w-2xl text-[color:var(--ink-soft)]">
        Оракул, сессии и практики. Физические товары — с доставкой; цифровые —
        через кабинет в проде.
      </p>
      <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
