"use client";

import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ProductCard } from "@/components/product-card";
import { formatPrice, getProduct, type Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { oracleCatalogHref } from "@/lib/catalog-url";

const catalogSlugs = [
  "orakul-lyubvi",
  "podarochnyy-sertifikat",
  "pechatnyy-sertifikat",
] as const;

/** Demo shipping weights (kg) until Woo stock weights are wired. */
function unitWeightKg(product: Product) {
  if (!product.needsShipping) return 0;
  if (product.category === "oracle") return 0.5;
  return 0.2;
}

function formatWeightKg(kg: number) {
  if (kg <= 0) return "—";
  return `${kg.toLocaleString("ru-BY", {
    maximumFractionDigits: 2,
  })} кг`;
}

function productImage(product: Product) {
  return product.image ?? product.gallery?.[0];
}

export default function CartPage() {
  const { lines, total, count, setQty, remove, clear } = useCart();
  const layoutRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const asideRef = useRef<HTMLElement>(null);
  const [compact, setCompact] = useState(false);
  const [mounted, setMounted] = useState(false);

  const weightKg = lines.reduce(
    (sum, line) => sum + unitWeightKg(line.product) * line.qty,
    0,
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (lines.length === 0) {
      setCompact(false);
      return;
    }

    const layout = layoutRef.current;
    const list = listRef.current;
    const aside = asideRef.current;
    if (!layout || !list || !aside) return;

    const sync = () => {
      // Aside wrapped under the list when its top is clearly below the list top.
      setCompact(aside.offsetTop > list.offsetTop + 12);
    };

    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(layout);
    ro.observe(list);
    ro.observe(aside);
    window.addEventListener("resize", sync);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [lines.length]);

  const summaryMeta = [
    `${count} ${count === 1 ? "товар" : count < 5 ? "товара" : "товаров"}`,
    weightKg > 0 ? formatWeightKg(weightKg) : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const catalogProducts = catalogSlugs
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p));

  const oracleSection = (
    <section className="mt-16 md:mt-24">
      <h2 className="type-title text-[clamp(1.75rem,4vw,2.5rem)] text-[color:var(--ink)]">
        Познакомьтесь с нашим оракулом
      </h2>
      <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
        {catalogProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );

  if (lines.length === 0) {
    return (
      <div className="pb-16 md:pb-24">
        {/* First viewport: image + empty copy only; oracle starts below the fold */}
        <div className="flex min-h-[calc(100svh-5.25rem)] flex-col mt-[5.25rem]">
          <div className="relative min-h-0 w-full flex-1 overflow-hidden">
            <Image
              src="/images/cart/empty.avif"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="mx-auto w-full max-w-[1680px] shrink-0 px-5 pb-10 pt-8 md:px-10 md:pb-12 md:pt-10 lg:px-14">
            <div className="mx-auto flex max-w-xl flex-col items-center text-center">
              <h1 className="type-title text-[clamp(1.75rem,4vw,2.25rem)] text-[color:var(--ink)]">
                В корзине пока ничего нет
              </h1>
              <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
                Возможно, именно сейчас самое время найти то, что откликнется
                вашему сердцу.
              </p>
              <Link
                href={oracleCatalogHref}
                className="ripple-rect ripple-rect--on-dark type-nav mt-8 inline-flex items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white"
              >
                <span className="relative z-[1] whitespace-nowrap">
                  Перейти в каталог
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1680px] px-5 md:px-10 lg:px-14">
          {oracleSection}
        </div>
      </div>
    );
  }

  return (
    <div
      className={[
        "mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14",
        compact && "pb-28 md:pb-28",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <h1 className="type-title text-[clamp(2.5rem,5vw,3.75rem)] text-[color:var(--ink)]">
        Корзина
      </h1>

      <div
        ref={layoutRef}
        className={[
          "mt-12 flex flex-wrap items-start md:mt-16",
          compact
            ? "gap-x-10 gap-y-0 lg:gap-x-14 xl:gap-x-20"
            : "gap-10 lg:gap-14 xl:gap-20",
        ].join(" ")}
      >
          <ul
            ref={listRef}
            className="flex min-w-0 flex-[1_1_28rem] flex-col gap-8 md:gap-10"
          >
            {lines.map((line) => {
              const img = productImage(line.product);
              const lineTotal = line.product.price * line.qty;
              return (
                <li
                  key={line.slug}
                  className="@container/line grid grid-cols-[minmax(5.5rem,7.5rem)_minmax(0,1fr)] items-start gap-x-4 gap-y-3 sm:grid-cols-[minmax(7rem,9.5rem)_minmax(0,1fr)] sm:gap-x-5 md:gap-x-6"
                >
                  <Link
                    href={`/catalog/${line.slug}`}
                    className="relative aspect-[520/659] w-full overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)]"
                  >
                    <div className="absolute inset-3 overflow-hidden sm:inset-4">
                      {img ? (
                        <Image
                          src={img}
                          alt={line.product.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 30vw, 160px"
                        />
                      ) : (
                        <div
                          className="absolute inset-0 bg-[color:var(--paper-soft)]"
                          aria-hidden
                        />
                      )}
                    </div>
                  </Link>

                  <div className="flex min-w-0 flex-col gap-2 text-[color:var(--ink)]">
                    <p className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.02em]">
                      {formatPrice(lineTotal, line.product.currency)}
                    </p>

                    <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between xl:gap-6">
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <Link
                          href={`/catalog/${line.slug}`}
                          className="text-base font-medium leading-6 transition hover:opacity-70"
                        >
                          {line.product.listTitle ?? line.product.title}
                        </Link>
                        <p className="text-base font-normal leading-[1.625] text-[color:var(--ink-soft)]">
                          {formatPrice(line.product.price, line.product.currency)}{" "}
                          · шт.
                        </p>
                      </div>

                      {/* Under unit price on ≤lg; to the right from xl when column fits */}
                      <div className="hidden shrink-0 flex-nowrap items-center gap-3 @min-[22rem]/line:flex">
                        <div
                          className="type-nav inline-flex items-stretch border border-[color:var(--accent)] bg-transparent text-[color:var(--ink)]"
                          role="group"
                          aria-label="Количество"
                        >
                          <button
                            type="button"
                            className="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
                            aria-label="Уменьшить"
                            onClick={() => setQty(line.slug, line.qty - 1)}
                          >
                            −
                          </button>
                          <span className="flex min-w-[2.5rem] flex-1 items-center justify-center tabular-nums">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            className="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
                            aria-label="Увеличить"
                            onClick={() => setQty(line.slug, line.qty + 1)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => remove(line.slug)}
                          aria-label="Убрать из корзины"
                          className="grid size-[calc(1.25em+1.75rem)] shrink-0 place-items-center border border-[color:var(--line)] text-[color:var(--ink)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                        >
                          <Trash2 className="h-5 w-5" strokeWidth={1.75} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Under image only when line is too narrow for text-column controls */}
                  <div className="col-span-2 col-start-1 row-start-2 flex flex-nowrap items-center gap-3 @min-[22rem]/line:hidden">
                    <div
                      className="type-nav inline-flex items-stretch border border-[color:var(--accent)] bg-transparent text-[color:var(--ink)]"
                      role="group"
                      aria-label="Количество"
                    >
                      <button
                        type="button"
                        className="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
                        aria-label="Уменьшить"
                        onClick={() => setQty(line.slug, line.qty - 1)}
                      >
                        −
                      </button>
                      <span className="flex min-w-[2.5rem] flex-1 items-center justify-center tabular-nums">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        className="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
                        aria-label="Увеличить"
                        onClick={() => setQty(line.slug, line.qty + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => remove(line.slug)}
                      aria-label="Убрать из корзины"
                      className="grid size-[calc(1.25em+1.75rem)] shrink-0 place-items-center border border-[color:var(--line)] text-[color:var(--ink)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                    >
                      <Trash2 className="h-5 w-5" strokeWidth={1.75} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside
            ref={asideRef}
            className={[
              "w-full basis-[22rem] grow-0 shrink border border-[color:var(--line)] bg-[color:var(--paper)] p-7 md:p-8 lg:sticky lg:top-28 xl:basis-[400px]",
              compact &&
                "pointer-events-none h-0 overflow-hidden border-0 p-0 opacity-0",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-hidden={compact}
          >
            <p className="type-title text-[clamp(1.75rem,3vw,2.35rem)] text-[color:var(--ink)]">
              {formatPrice(total, "BYN")}
            </p>
            <dl className="mt-6 space-y-3 text-[0.95rem] text-[color:var(--ink-soft)] md:text-[1.05rem]">
              <div className="flex items-baseline justify-between gap-4">
                <dt>Товары</dt>
                <dd className="tabular-nums text-[color:var(--ink)]">{count}</dd>
              </div>
              {weightKg > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt>Вес</dt>
                  <dd className="tabular-nums text-[color:var(--ink)]">
                    {formatWeightKg(weightKg)}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/checkout"
                className="ripple-rect ripple-rect--on-dark type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white"
              >
                <span className="relative z-[1] whitespace-nowrap">
                  К оформлению
                </span>
              </Link>
              <button
                type="button"
                onClick={clear}
                className="ripple-rect type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]"
              >
                <span className="relative z-[1] whitespace-nowrap">Очистить</span>
              </button>
            </div>
          </aside>
        </div>

      {oracleSection}

      {mounted &&
        compact &&
        createPortal(
          <div
            className="product-buy-bar fixed inset-x-0 bottom-0 z-[60] border-t border-[color:var(--line)] bg-white px-3 py-3"
            style={{
              paddingRight: "calc(0.75rem + var(--scroll-lock-pad, 0px))",
            }}
          >
            <div className="mx-auto flex max-w-[1680px] flex-col gap-3">
              <div className="flex min-w-0 items-baseline gap-x-3">
                <p className="shrink-0 text-[clamp(1.35rem,3.5vw,1.75rem)] font-medium leading-[1.22] tracking-[-0.02em] text-[color:var(--ink)]">
                  {formatPrice(total, "BYN")}
                </p>
                <p className="min-w-0 truncate text-sm text-[color:var(--ink-soft)]">
                  {summaryMeta}
                </p>
              </div>
              <div className="flex gap-3 xs:grid xs:grid-cols-2">
                <button
                  type="button"
                  onClick={clear}
                  className="ripple-rect type-nav inline-flex w-auto shrink-0 items-center justify-center border border-[color:var(--accent)] bg-transparent px-4 py-3.5 text-[color:var(--ink)] xs:w-full"
                >
                  <span className="relative z-[1] whitespace-nowrap">
                    Очистить
                  </span>
                </button>
                <Link
                  href="/checkout"
                  className="ripple-rect ripple-rect--on-dark type-nav inline-flex min-w-0 flex-1 items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-4 py-3.5 text-white xs:w-full"
                >
                  <span className="relative z-[1] whitespace-nowrap">
                    К оформлению
                  </span>
                </Link>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
