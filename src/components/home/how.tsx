import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";
import { loveAccent } from "@/lib/love-accent";

export function HomeHow() {
  const { how } = homeContent;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
        <SectionEyebrow>{how.eyebrow}</SectionEyebrow>
        <div className="mt-8 grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20 xl:gap-28">
          <h2 className="type-title max-w-[14rem] text-[clamp(3rem,6vw,5.5rem)] text-[color:var(--ink)] md:max-w-[18rem]">
            {how.title}
          </h2>

          <div>
            {how.paragraphs.map((p, i) => (
              <p
                key={p}
                className="type-lead-lg border-b border-[color:var(--line)] py-6 text-[color:var(--ink-soft)] first:pt-0 last:border-b-0 last:pb-0 md:py-7"
              >
                <span className="type-eyebrow mb-3 block text-[color:var(--muted)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {loveAccent(p)}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
