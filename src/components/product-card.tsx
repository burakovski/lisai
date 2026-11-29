import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";
import { AddToCartButton } from "@/components/add-to-cart-button";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col border-b border-[color:var(--line)] pb-8 pt-2">
      <Link href={`/catalog/${product.slug}`} className="block">
        <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-[color:var(--paper-soft)]">
          <p className="absolute bottom-4 left-4 font-[family-name:var(--font-serif)] text-4xl italic text-[color:var(--ink)]/30">
            {product.title.slice(0, 1)}
          </p>
        </div>
        <h3 className="text-2xl font-semibold tracking-[-0.03em] text-[color:var(--ink)] transition group-hover:opacity-70">
          {product.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">
          {product.short}
        </p>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <div>
          <p className="text-lg text-[color:var(--ink)]">
            {formatPrice(product.price, product.currency)}
          </p>
          <p className="text-xs text-[color:var(--muted)]">
            {product.needsShipping
              ? "Белпочта"
              : product.downloadable
                ? "Электронный"
                : product.duration}
          </p>
        </div>
        <AddToCartButton slug={product.slug} className="px-4 py-2.5" />
      </div>
    </article>
  );
}
