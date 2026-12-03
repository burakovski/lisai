import Link from "next/link";
import { formatPrice, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

const mistByCategory: Record<Product["category"], string> = {
  oracle:
    "radial-gradient(ellipse 75% 70% at 50% 42%, rgba(234,207,214,0.92) 0%, rgba(167,116,121,0.55) 45%, rgba(255,255,255,0) 72%)",
  session:
    "radial-gradient(ellipse 75% 70% at 50% 42%, rgba(201,168,168,0.85) 0%, rgba(135,75,74,0.4) 48%, rgba(255,255,255,0) 72%)",
  practice:
    "radial-gradient(ellipse 75% 70% at 50% 42%, rgba(246,246,245,0.95) 0%, rgba(184,90,90,0.28) 42%, rgba(255,255,255,0) 72%)",
  gift:
    "radial-gradient(ellipse 75% 70% at 50% 42%, rgba(235,228,228,0.95) 0%, rgba(167,116,121,0.38) 48%, rgba(255,255,255,0) 72%)",
  goods:
    "radial-gradient(ellipse 75% 70% at 50% 42%, rgba(246,246,245,0.9) 0%, rgba(61,40,36,0.18) 48%, rgba(255,255,255,0) 72%)",
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className={cn(
        "group relative flex min-h-[min(72svh,42rem)] flex-col overflow-hidden bg-[color:var(--paper)]",
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
        style={{ background: mistByCategory[product.category] }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 mix-blend-multiply transition-opacity duration-700 ease-out group-hover:opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 50% 55%, transparent 30%, rgba(255,255,255,0.35) 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-[1] flex flex-1 flex-col px-6 py-8 md:px-8 md:py-10">
        <h3 className="type-title text-center text-[clamp(1.65rem,2.4vw,2.35rem)] text-[color:var(--ink)]">
          {product.title}
        </h3>

        <Link
          href={`/catalog/${product.slug}`}
          className="relative mx-auto mt-8 flex w-full max-w-[18rem] flex-1 items-center justify-center"
        >
          <div className="relative aspect-square w-full max-h-[16rem]">
            <span
              className="absolute left-0 top-0 text-[1.1rem] leading-none text-[color:var(--ink)]/35 transition-colors duration-500 group-hover:text-[color:var(--ink)]/70"
              aria-hidden
            >
              +
            </span>
            <span
              className="absolute right-0 top-0 text-[1.1rem] leading-none text-[color:var(--ink)]/35 transition-colors duration-500 group-hover:text-[color:var(--ink)]/70"
              aria-hidden
            >
              +
            </span>
            <span
              className="absolute bottom-0 left-0 text-[1.1rem] leading-none text-[color:var(--ink)]/35 transition-colors duration-500 group-hover:text-[color:var(--ink)]/70"
              aria-hidden
            >
              +
            </span>
            <span
              className="absolute bottom-0 right-0 text-[1.1rem] leading-none text-[color:var(--ink)]/35 transition-colors duration-500 group-hover:text-[color:var(--ink)]/70"
              aria-hidden
            >
              +
            </span>
            <div className="absolute inset-6 flex items-center justify-center">
              <p className="font-[family-name:var(--font-serif)] text-[clamp(5rem,12vw,7.5rem)] italic leading-none text-[color:var(--ink)]/20 transition-[color,transform] duration-700 group-hover:scale-[1.04] group-hover:text-[color:var(--ink)]/35">
                {product.title.slice(0, 1)}
              </p>
            </div>
          </div>
        </Link>

        <p className="mt-6 text-center text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
          {product.short}
        </p>
        <p className="mt-3 text-center type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
          {formatPrice(product.price, product.currency)}
          {" · "}
          {product.needsShipping
            ? "Белпочта"
            : product.downloadable
              ? "Электронный"
              : product.duration}
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href={`/catalog/${product.slug}`}
            className="ripple-rect type-nav inline-flex w-full max-w-[16rem] items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-center text-[color:var(--ink)] transition-[background-color,color,border-color] duration-300 group-hover:border-[color:var(--accent)] group-hover:bg-[color:var(--accent)] group-hover:text-white"
          >
            <span className="relative z-[1] whitespace-nowrap">К продукту</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
