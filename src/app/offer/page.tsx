import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Публичная оферта",
};

export default function OfferPage() {
  return (
    <div className="mx-auto max-w-[800px] px-5 py-20 md:px-10 md:py-28">
      <p className="type-eyebrow text-[color:var(--muted)]">Документы</p>
      <h1 className="type-title mt-4 text-[clamp(2rem,4vw,3rem)] text-[color:var(--ink)]">
        Публичная оферта
      </h1>
      <div className="type-lead mt-10 space-y-5 text-[color:var(--ink-soft)]">
        <p>
          Настоящий документ является официальным предложением {site.name}{" "}
          заключить договор купли-продажи товаров и услуг дистанционным
          способом на условиях, изложенных ниже.
        </p>
        <p>
          Оформление заказа на сайте означает полное согласие покупателя с
          условиями оферты, доставки и оплаты.
        </p>
        <p>
          Контакты продавца:{" "}
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>
          ,{" "}
          <a href={`tel:${site.phone}`} className="underline">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
