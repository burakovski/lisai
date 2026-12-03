import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Каталог",
  description: "Оракул, сессии и практики Лисай Маргариты.",
};

export default function CatalogPage() {
  return (
    <div className="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <h1 className="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Каталог
      </h1>
      <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
        Оракул, сессии и практики. Физические товары — с доставкой; цифровые —
        через кабинет в проде.
      </p>
      <div className="mt-12 grid md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.slug}
            className="-mb-px -mr-px border border-[color:var(--line)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
