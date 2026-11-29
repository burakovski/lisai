import { FaqAccordion } from "@/components/faq-accordion";
import { homeContent } from "@/data/home";

export function HomeFaq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-white">
      <div className="mx-auto max-w-[900px] px-5 py-24 md:px-10 md:py-28">
        <h2 className="type-title text-[clamp(2.5rem,5vw,4.5rem)] text-[color:var(--ink)]">
          Вопросы
        </h2>
        <div className="mt-10">
          <FaqAccordion items={homeContent.faq} />
        </div>
      </div>
    </section>
  );
}
