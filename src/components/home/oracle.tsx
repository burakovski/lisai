import { AnimatedSmoke } from "@/components/animated-smoke";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";
import { loveAccent } from "@/lib/love-accent";

export function HomeOracle() {
  const { oracle } = homeContent;

  return (
    <section
      id="oracle"
      className="relative flex min-h-[100svh] items-center overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse 80% 65% at 78% 48%, #EACFD6 0%, #C99A9E 42%, #A77479 100%)",
      }}
    >
      <AnimatedSmoke
        tone="rose"
        sideBias={1}
        interactive
        scrollLinked
        smokeDensity={1.15}
        smokeScale={1.33}
        smokeTurbulence={0.5}
        smokeOpacity={1.55}
        smokeSpeed={0.7}
        cursorSensitivity={1}
        minCursorSpeed={0.4}
        maxCursorSpeed={2.6}
        impulseStrength={1}
        inertia={0.94}
        decay={0.968}
        influenceRadius={0.4}
        expansion={1.1}
        className="z-0 scale-[1.05] origin-right"
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_82%_50%,rgba(234,207,214,0.35),transparent_42%)]" />

      <div className="relative z-[1] mx-auto w-full max-w-[1680px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
          <div className="max-w-xl">
            <SectionEyebrow tone="on-dark">Продукт</SectionEyebrow>
            <h2 className="type-display mt-8 text-[clamp(4rem,10vw,8.5rem)]">
              {oracle.title}
            </h2>
            <div className="mt-6 space-y-1">
              {oracle.subtitles.map((line) => (
                <p key={line} className="type-body-caps text-white/75">
                  {line}
                </p>
              ))}
            </div>
            <div className="mt-6 space-y-5">
              {oracle.leftParagraphs.map((p) => (
                <p
                  key={p}
                  className="type-body text-white/85 [text-indent:2.7em] md:text-[1.15rem]"
                >
                  {loveAccent(p)}
                </p>
              ))}
            </div>
          </div>

          <div className="relative z-[2] w-full min-w-0">
            <div className="flex w-full flex-col gap-5 md:gap-6 lg:pl-4">
              {oracle.cards.map((card, i) => (
                <div
                  key={i}
                  className={[
                    "relative isolate flex w-fit min-h-[200px] max-w-[min(100%,32rem)] items-center justify-center self-start overflow-hidden border border-white/20 bg-[#A77479] px-9 py-9 md:min-h-[220px] md:px-10 md:py-10 lg:min-h-[240px] lg:max-w-[min(100%,36rem)] lg:px-11 lg:py-11",
                    i === 1 && "lg:ml-auto lg:translate-x-[8%]",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full border border-white/10"
                    aria-hidden
                  />
                  <div className="w-full space-y-5 text-left">
                    {card.text.split("\n\n").map((para) => (
                      <p
                        key={para.slice(0, 24)}
                        className="type-body-caps whitespace-pre-line text-white/60"
                        style={{ textIndent: "2.7em" }}
                      >
                        {loveAccent(
                          para,
                          "uppercase italic font-semibold tracking-[-0.02em] text-white",
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}