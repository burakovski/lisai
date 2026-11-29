import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";

export function HomeHow() {
  const { how } = homeContent;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 xl:gap-28">
          <div>
            <SectionEyebrow className="max-w-[12rem]">Практика</SectionEyebrow>
            <h2 className="type-title mt-8 max-w-[14rem] text-[clamp(2.4rem,5vw,4.5rem)] text-[color:var(--ink)] md:max-w-[18rem]">
              {how.title}
            </h2>
            <p className="type-display mt-14 text-[clamp(2.25rem,5.5vw,4.25rem)] text-[color:var(--ink)]">
              между строк
            </p>
          </div>

          <div className="border-t border-[color:var(--ink)] pt-8 md:pt-10 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-2 xl:pl-16">
            {how.paragraphs.map((p, i) => (
              <p
                key={p}
                className="type-lead border-b border-[color:var(--line)] py-6 text-[clamp(1.1rem,1.5vw,1.4rem)] text-[color:var(--ink-soft)] first:pt-0 last:border-b-0 last:pb-0 md:py-7"
              >
                <span className="type-eyebrow mb-3 block text-[color:var(--muted)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p.includes("ЛЮБВИ") ? (
                  <>
                    {p.split("ЛЮБВИ")[0]}
                    <span className="font-semibold tracking-[-0.02em] text-[color:var(--ink)]">
                      ЛЮБВИ
                    </span>
                    {p.split("ЛЮБВИ")[1]}
                  </>
                ) : (
                  p
                )}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
