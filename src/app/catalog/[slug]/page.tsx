import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { BuyButton } from "@/components/buy-button";
import { FaqAccordion } from "@/components/faq-accordion";
import { ProductBuyActions } from "@/components/product-buy-actions";
import { ProductGallery } from "@/components/product-gallery";
import { ProductMobileHero } from "@/components/product-mobile-hero";
import { ProductScrollGallery } from "@/components/product-scroll-gallery";
import { ProductSpecs } from "@/components/product-specs";
import { formatPrice, getProduct, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Товар" };
  return { title: product.title, description: product.short };
}

const oracleFaq = [
  {
    q: "Что входит в комплект?",
    a: "Колода карт, проводник по оракулу и упаковка.",
  },
  {
    q: "Это предсказания?",
    a: "Нет. Оракул направляет внимание к присутствию и к выбору Любви — без приговора.",
  },
  {
    q: "Как доставка и оплата?",
    a: "Физический комплект отправляется почтой. Подробности — на странице доставки. Оплата в демо — мок.",
  },
] as const;

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const isOracle = product.category === "oracle";
  const gallery = product.gallery?.length
    ? product.gallery
    : product.image
      ? [product.image]
      : [];

  if (isOracle) {
    return (
      <div className="mx-auto w-full max-w-[1680px] pb-16 sm:px-10 sm:pb-24 sm:pt-32 lg:px-14">
        {/* Mobile ≤639 */}
        <div className="sm:hidden pt-[5.25rem] pb-24">
          {gallery.length > 0 && (
            <ProductMobileHero
              images={gallery}
              alt={product.title}
              title={product.title}
              priceLabel={formatPrice(product.price, product.currency)}
            />
          )}

          <div className="px-5 pt-6">
            <p className="text-[clamp(1.75rem,2.5vw,2.25rem)] font-medium leading-[1.22] tracking-[-0.02em] text-[color:var(--ink)]">
              {formatPrice(product.price, product.currency)}
            </p>
            <h1 className="mt-2 text-base font-medium leading-6 text-[color:var(--ink)]">
              {product.title}
            </h1>
            <p className="mt-0.5 text-base font-normal leading-[1.625] text-[color:var(--ink-soft)]">
              {product.short}
            </p>

            <ProductBuyActions slug={product.slug} variant="sticky" />

            {product.specs && <ProductSpecs specs={product.specs} />}

            {gallery.length > 1 && (
              <div className="mt-10">
                <ProductScrollGallery
                  images={gallery}
                  alt={product.title}
                  omitFirst
                />
              </div>
            )}
          </div>
        </div>

        {/* Tablet / desktop ≥640 */}
        <div className="relative z-0 hidden px-5 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] sm:items-start sm:gap-6 sm:px-0 md:gap-8 lg:grid-cols-[minmax(17rem,0.36fr)_minmax(0,0.64fr)] lg:gap-14 xl:gap-20">
          <aside className="flex flex-col overflow-hidden sm:sticky sm:top-28 sm:h-[calc(100svh-7rem)] sm:max-h-[calc(100svh-7rem)] sm:self-start">
            <div className="shrink-0">
              <Link
                href="/catalog"
                className="type-eyebrow !leading-[1.25] text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
              >
                ← Каталог
              </Link>

              <h1 className="type-title mt-8 text-[clamp(1.75rem,3vw,2.35rem)] text-[color:var(--ink)]">
                {product.title}
              </h1>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
                {product.short}
              </p>

              <p className="mt-8 type-title text-[clamp(1.75rem,3vw,2.35rem)] text-[color:var(--ink)]">
                {formatPrice(product.price, product.currency)}
              </p>

              <ProductBuyActions slug={product.slug} variant="inline" />
            </div>

            {product.specs && (
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden pt-8">
                <ProductSpecs specs={product.specs} />
              </div>
            )}
          </aside>

          <ProductScrollGallery images={gallery} alt={product.title} />
        </div>

        <div className="relative z-10 mt-16 px-5 sm:mt-24 sm:px-0">
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
            Вопросы о продукте
          </h2>
          <div className="mt-8">
            <FaqAccordion items={oracleFaq} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <Link
        href="/catalog"
        className="type-eyebrow !leading-[1.25] text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
      >
        ← Каталог
      </Link>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
        {gallery.length > 0 ? (
          <ProductGallery images={gallery} alt={product.title} />
        ) : (
          <div className="relative aspect-[3/4] min-h-[min(72svh,40rem)] overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper-soft)] md:min-h-[min(78svh,48rem)]">
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <p className="font-[family-name:var(--font-serif)] text-[clamp(5rem,14vw,9rem)] italic leading-none text-[color:var(--ink)]/20">
                {product.title.slice(0, 1)}
              </p>
            </div>
          </div>
        )}

        <div>
          <h1 className="type-title text-[clamp(2.4rem,5vw,3.75rem)] text-[color:var(--ink)]">
            {product.title}
          </h1>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
            {product.short}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 text-[0.95rem]">
            <div>
              <dt className="type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
                Длительность
              </dt>
              <dd className="mt-2 text-[color:var(--ink)]">{product.duration}</dd>
            </div>
          </dl>

          <p className="mt-8 type-title text-[clamp(1.75rem,3vw,2.5rem)] text-[color:var(--ink)]">
            {formatPrice(product.price, product.currency)}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:inline-grid sm:grid-cols-2">
            <BuyButton
              slug={product.slug}
              label="Купить"
              className="w-full px-7 py-3.5"
            />
            <AddToCartButton
              slug={product.slug}
              label="В корзину"
              variant="outline"
              className="w-full"
            />
          </div>

          <div className="mt-10 space-y-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
