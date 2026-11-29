import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных",
};

export default function ConsentPage() {
  return (
    <div className="mx-auto max-w-[800px] px-5 py-20 md:px-10 md:py-28">
      <p className="type-eyebrow text-[color:var(--muted)]">Документы</p>
      <h1 className="type-title mt-4 text-[clamp(2rem,4vw,3rem)] text-[color:var(--ink)]">
        Согласие на обработку персональных данных
      </h1>
      <div className="type-lead mt-10 space-y-5 text-[color:var(--ink-soft)]">
        <p>
          Оставляя заявку или оформляя заказ на сайте {site.name}, вы даёте
          согласие на обработку персональных данных в соответствии с Политикой
          конфиденциальности.
        </p>
        <p>
          Согласие включает сбор, хранение и использование данных для связи по
          заказу, консультаций и доставки.
        </p>
        <p>
          Отозвать согласие можно по запросу на{" "}
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
