import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { FaqAccordion } from "@/components/faq-accordion";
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
    a: "Колода из 54 карт и книга формата А5 с инструкцией.",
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

const mistByCategory: Record<
  NonNullable<ReturnType<typeof getProduct>>["category"],
  string
> = {
  oracle:
    "radial-gradient(ellipse 80% 70% at 55% 45%, rgba(234,207,214,0.85) 0%, rgba(167,116,121,0.45) 48%, rgba(246,246,245,0.2) 100%)",
  session:
    "radial-gradient(ellipse 80% 70% at 55% 45%, rgba(201,168,168,0.8) 0%, rgba(135,75,74,0.35) 50%, rgba(246,246,245,0.2) 100%)",
  practice:
    "radial-gradient(ellipse 80% 70% at 55% 45%, rgba(246,246,245,0.9) 0%, rgba(184,90,90,0.22) 48%, rgba(246,246,245,0.15) 100%)",
  gift:
    "radial-gradient(ellipse 80% 70% at 55% 45%, rgba(235,228,228,0.9) 0%, rgba(167,116,121,0.32) 50%, rgba(246,246,245,0.15) 100%)",
  goods:
    "radial-gradient(ellipse 80% 70% at 55% 45%, rgba(246,246,245,0.85) 0%, rgba(61,40,36,0.14) 50%, rgba(246,246,245,0.15) 100%)",
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const isOracle = product.category === "oracle";

  return (
    <div className="mx-auto w-full max-w-[1680px] px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-32 lg:px-14">
      <Link
        href="/catalog"
        className="type-eyebrow !leading-[1.25] text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
      >
        ← Каталог
      </Link>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div
          className="relative min-h-[360px] overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper-soft)] md:min-h-[560px]"
          style={{ backgroundImage: mistByCategory[product.category] }}
        >
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <p className="font-[family-name:var(--font-serif)] text-[clamp(5rem,14vw,9rem)] italic leading-none text-[color:var(--ink)]/20">
              {product.title.slice(0, 1)}
            </p>
          </div>
          {isOracle && (
            <p className="absolute left-6 top-6 max-w-xs type-eyebrow !leading-[1.25] text-[color:var(--muted)] md:left-8 md:top-8">
              Галерея фото появится после загрузки материалов
            </p>
          )}
        </div>

        <div>
          <h1 className="type-title text-[clamp(2.4rem,5vw,3.75rem)] text-[color:var(--ink)]">
            {product.title}
          </h1>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
            {product.short}
          </p>

          {product.kit && (
            <ul className="mt-8 space-y-2 border-y border-[color:var(--line)] py-6 text-[0.95rem] text-[color:var(--ink-soft)]">
              {product.kit.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-4 text-[0.95rem]">
            {!isOracle && (
              <div>
                <dt className="type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
                  Длительность
                </dt>
                <dd className="mt-2 text-[color:var(--ink)]">{product.duration}</dd>
              </div>
            )}
            <div>
              <dt className="type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
                Формат
              </dt>
              <dd className="mt-2 text-[color:var(--ink)]">{product.format}</dd>
            </div>
            <div>
              <dt className="type-eyebrow !leading-[1.25] text-[color:var(--muted)]">
                Доставка
              </dt>
              <dd className="mt-2 text-[color:var(--ink)]">
                {product.needsShipping ? "Белпочта / мир" : "Не требуется"}
              </dd>
            </div>
          </dl>

          <p className="mt-8 type-title text-[clamp(1.75rem,3vw,2.5rem)] text-[color:var(--ink)]">
            {formatPrice(product.price, product.currency)}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <AddToCartButton
              slug={product.slug}
              label="Купить"
              className="px-7 py-3.5"
            />
            <Link
              href="/contacts"
              className="ripple-rect type-nav inline-flex items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]"
            >
              <span className="relative z-[1] whitespace-nowrap">
                Спросить перед покупкой
              </span>
            </Link>
          </div>

          <div className="mt-10 space-y-4 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      {isOracle && (
        <div className="mt-24 max-w-[800px]">
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)] text-[color:var(--ink)]">
            Вопросы о продукте
          </h2>
          <div className="mt-8">
            <FaqAccordion items={oracleFaq} />
          </div>
          <p className="mt-10 text-[0.95rem] text-[color:var(--muted)]">
            Условия доставки и оплаты — на странице{" "}
            <Link
              href="/delivery"
              className="text-[color:var(--accent)] underline underline-offset-2"
            >
              Доставка
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
