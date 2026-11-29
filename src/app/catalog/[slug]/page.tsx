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

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const isOracle = product.category === "oracle";

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-10 md:py-24">
      <Link
        href="/catalog"
        className="text-sm text-[color:var(--muted)] transition hover:text-[color:var(--ink)]"
      >
        ← Каталог
      </Link>

      <div className="mt-10 grid gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative min-h-[360px] overflow-hidden bg-[color:var(--paper-soft)] md:min-h-[520px]">
          <div className="absolute inset-0 flex items-end p-8">
            <p className="font-[family-name:var(--font-serif)] text-5xl italic text-[color:var(--ink)]/20 md:text-7xl">
              {product.title}
            </p>
          </div>
          {isOracle && (
            <p className="absolute left-8 top-8 max-w-xs type-eyebrow text-[color:var(--muted)]">
              Галерея фото появится после загрузки материалов
            </p>
          )}
        </div>

        <div>
          <h1 className="type-title text-[clamp(2.4rem,5vw,3.75rem)] text-[color:var(--ink)]">
            {product.title}
          </h1>
          <p className="mt-4 text-lg text-[color:var(--ink-soft)]">{product.short}</p>

          {product.kit && (
            <ul className="mt-8 space-y-2 border-y border-[color:var(--line)] py-6 text-sm text-[color:var(--ink-soft)]">
              {product.kit.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            {!isOracle && (
              <div>
                <dt className="text-[color:var(--muted)]">Длительность</dt>
                <dd className="mt-1 text-[color:var(--ink)]">{product.duration}</dd>
              </div>
            )}
            <div>
              <dt className="text-[color:var(--muted)]">Формат</dt>
              <dd className="mt-1 text-[color:var(--ink)]">{product.format}</dd>
            </div>
            <div>
              <dt className="text-[color:var(--muted)]">Доставка</dt>
              <dd className="mt-1 text-[color:var(--ink)]">
                {product.needsShipping ? "Белпочта / мир" : "Не требуется"}
              </dd>
            </div>
          </dl>

          <p className="mt-8 text-3xl font-medium tracking-tight text-[color:var(--ink)]">
            {formatPrice(product.price, product.currency)}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <AddToCartButton slug={product.slug} label="Купить" />
            <Link
              href="/contacts"
              className="border border-[color:var(--line)] px-5 py-3 text-sm text-[color:var(--ink)] transition hover:border-[color:var(--ink)]"
            >
              Спросить перед покупкой
            </Link>
          </div>

          <div className="mt-10 space-y-4 text-[color:var(--ink-soft)] leading-relaxed">
            <p>{product.description}</p>
          </div>
        </div>
      </div>

      {isOracle && (
        <div className="mt-24 max-w-[800px]">
          <h2 className="type-title text-[clamp(1.75rem,3vw,2.25rem)]">
            Вопросы о продукте
          </h2>
          <div className="mt-8">
            <FaqAccordion items={oracleFaq} />
          </div>
          <p className="mt-10 text-sm text-[color:var(--muted)]">
            Условия доставки и оплаты — на странице{" "}
            <Link href="/delivery" className="underline underline-offset-4">
              Доставка
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
