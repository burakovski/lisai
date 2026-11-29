import { DepthFlythrough } from "@/components/depth-flythrough";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";

export function HomePhilosophy() {
  const { philosophy } = homeContent;

  return (
    <>
      <DepthFlythrough words={philosophy.words} />

      {/* Centered intro — full viewport, then about scrolls in */}
      <section className="relative flex min-h-[100svh] items-center justify-center bg-white">
        <div className="mx-auto w-full max-w-[720px] px-5 py-24 text-center md:px-10">
          <SectionEyebrow className="mx-auto max-w-[10rem]">
            {philosophy.eyebrow}
          </SectionEyebrow>

          <div className="mt-10 flex flex-col gap-6 md:mt-12 md:gap-8">
            {philosophy.paragraphs.map((p) => (
              <p
                key={p}
                className="type-lead text-[clamp(1.45rem,2.8vw,2.1rem)] text-[color:var(--ink)]"
              >
                {p}{" "}
                <span className="font-semibold tracking-[-0.02em]">
                  {philosophy.accent}
                </span>
                .
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
