import Link from "next/link";
import { AnimatedSmoke } from "@/components/animated-smoke";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";

export function HomeOracle() {
  const { oracle } = homeContent;

  return (
    <section
      id="oracle"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[color:var(--ink)] text-white"
    >
      <AnimatedSmoke
        tone="dark"
        sideBias={1}
        interactive
        scrollLinked
        smokeDensity={1}
        smokeScale={1.4}
        smokeTurbulence={0.5}
        smokeOpacity={1}
        smokeSpeed={0.7}
        cursorSensitivity={1}
        minCursorSpeed={0.4}
        maxCursorSpeed={2.6}
        impulseStrength={1}
        inertia={0.94}
        decay={0.968}
        influenceRadius={0.4}
        expansion={1.1}
        className="z-0"
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_82%_50%,rgba(255,255,255,0.06),transparent_38%)]" />

      <div className="relative z-[1] mx-auto w-full max-w-[1680px] px-5 py-20 md:px-10 md:py-24 lg:px-14">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-20">
          <div className="max-w-xl">
            <SectionEyebrow tone="on-dark" className="max-w-[8rem]">
              Продукт
            </SectionEyebrow>
            <h2 className="type-display mt-8 text-[clamp(4rem,10vw,8.5rem)]">
              {oracle.title}
            </h2>
            <p className="type-body-caps mt-6 max-w-md text-white/70">
              {oracle.subtitle}
            </p>
            <Link
              href={oracle.cta.href}
              className="ripple-rect type-nav mt-10 inline-flex items-center bg-white px-7 py-3.5 text-[color:var(--ink)]"
            >
              <span className="relative z-[1]">{oracle.cta.label}</span>
            </Link>
          </div>

          <div className="relative z-[2] mx-auto w-full max-w-[640px] lg:mx-0 lg:max-w-none">
            <div className="flex flex-col gap-5 md:gap-6 lg:pl-4">
              {oracle.items.map((item, i) => (
                <div
                  key={item.label}
                  className="relative isolate min-h-[200px] overflow-hidden border border-white/15 bg-[#0a0a0a] p-8 md:min-h-[220px] md:p-10 lg:min-h-[240px]"
                  style={{
                    transform:
                      i === 1
                        ? "translateX(8%)"
                        : i === 2
                          ? "translateX(4%)"
                          : undefined,
                  }}
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full border border-white/10"
                    aria-hidden
                  />
                  <p className="type-title text-[clamp(2rem,3.5vw,2.75rem)] text-white/95">
                    {item.label}
                  </p>
                  <p className="type-body-caps mt-7 max-w-[22rem] text-white/55">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
