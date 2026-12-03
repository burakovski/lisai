import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { getProduct } from "@/data/products";

export const metadata: Metadata = {
  title: "Оракул",
  description: "Оракул и подарочные сертификаты Лисай Маргариты.",
};

const catalogSlugs = [
  "orakul-lyubvi",
  "podarochnyy-sertifikat",
  "pechatnyy-sertifikat",
] as const;

export default function CatalogPage() {
  const catalogProducts = catalogSlugs
    .map((slug) => getProduct(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto flex min-h-[100svh] w-full max-w-[1680px] flex-col px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <h1 className="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Оракул
      </h1>
      <div className="mt-12 grid flex-1 gap-10 md:mt-16 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
        {catalogProducts.map((product) => (
          <ProductCard key={product.slug} product={product} priority />
        ))}
      </div>
    </div>
  );
}
