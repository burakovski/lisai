import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";

export function HomeFuture() {
  const { future } = homeContent;

  return (
    <section className="border-y border-[color:var(--line)] bg-[color:var(--paper-soft)]">
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
        <div className="max-w-3xl">
          <SectionEyebrow className="max-w-[8rem]">
            {future.title}
          </SectionEyebrow>
          <p className="type-lead mt-10 text-[clamp(1.35rem,2.4vw,2rem)] text-[color:var(--ink)]">
            {future.text}
          </p>
        </div>
      </div>
    </section>
  );
}
