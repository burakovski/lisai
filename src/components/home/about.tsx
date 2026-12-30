import { ExpandImage } from "@/components/expand-image";
import { MissionHover } from "@/components/home/mission-hover";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";

export function HomeAbout() {
  const { about } = homeContent;

  return (
    <section id={about.id} className="relative scroll-mt-24 bg-white">
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:gap-14 xl:gap-20">
          <div className="grid min-w-0 grid-cols-1 md:grid-cols-[48px_minmax(0,1fr)] md:gap-6 lg:gap-8">
            <div className="hidden md:flex md:self-stretch md:items-end md:border-r md:border-[color:var(--ink)] md:pr-3">
              <p
                className="type-eyebrow whitespace-nowrap text-[color:var(--ink)]"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                {about.verticalLabel}
              </p>
            </div>

            <div className="min-w-0 max-w-[42rem] md:pt-2">
              <SectionEyebrow className="mb-6 md:hidden">
                {about.verticalLabel}
              </SectionEyebrow>
              <h2 className="type-title type-title-feature text-[color:var(--accent)]">
                {about.title}
              </h2>

              <div className="mt-10 md:mt-12">
                {about.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="type-lead mb-4 text-[color:var(--ink-soft)] last:mb-0 md:mb-5"
                    style={{ textIndent: "2.7em" }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="relative min-w-0 self-start">
            <div className="md:sticky md:top-28">
              <ExpandImage
                src="/images/margarita-v2.avif"
                alt="Маргарита Лисай"
                className="w-full max-w-[440px] md:ml-auto"
                sizes="(max-width: 768px) 100vw, 34vw"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[color:var(--line)] bg-white">
        <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-10 md:py-28 lg:px-14 lg:py-32">
          <MissionHover
            missionTitle={about.missionTitle}
            mission={about.mission}
          />
        </div>
      </div>
    </section>
  );
}