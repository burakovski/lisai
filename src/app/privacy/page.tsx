import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[800px] px-5 py-20 md:px-10 md:py-28">
      <p className="type-eyebrow text-[color:var(--muted)]">Документы</p>
      <h1 className="type-title mt-4 text-[clamp(2rem,4vw,3rem)] text-[color:var(--ink)]">
        Политика конфиденциальности
      </h1>
      <div className="type-lead mt-10 space-y-5 text-[color:var(--ink-soft)]">
        <p>
          Настоящая Политика определяет порядок обработки и защиты персональных
          данных пользователей сайта {site.name}.
        </p>
        <p>
          Оператор обрабатывает данные в целях исполнения заказов, обратной
          связи и улучшения сервиса. Данные не передаются третьим лицам, за
          исключением случаев, необходимых для доставки и оплаты.
        </p>
        <p>
          По вопросам обработки персональных данных:{" "}
          <a href={`mailto:${site.email}`} className="underline">
            {site.email}
          </a>
          , тел.{" "}
          <a href={`tel:${site.phone}`} className="underline">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
