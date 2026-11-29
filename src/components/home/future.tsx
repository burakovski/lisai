import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";

export function HomeFuture() {
  const { future } = homeContent;

  return (
    <section className="border-y border-[color:var(--line)] bg-[color:var(--paper-soft)]">
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-20">
          <div className="max-w-xl">
            <SectionEyebrow className="max-w-[8rem]">
              {future.title}
            </SectionEyebrow>
            <p className="type-lead mt-10 text-[clamp(1.35rem,2.4vw,2rem)] text-[color:var(--ink)]">
              {future.text}
            </p>
          </div>

          <ul className="grid gap-0 sm:grid-cols-2">
            {future.directions.map((d) => (
              <li
                key={d}
                className="border-t border-[color:var(--ink)]/20 py-5 type-title text-[clamp(1.35rem,2.2vw,1.85rem)] text-[color:var(--ink)] sm:odd:pr-8 sm:even:pl-8 sm:even:border-l"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
