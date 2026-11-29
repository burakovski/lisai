import Link from "next/link";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { Smoke } from "@/components/smoke";
import { homeContent } from "@/data/home";

export function HomeFinalCta() {
  const { finalCta } = homeContent;

  return (
    <section className="relative flex min-h-[70svh] items-center overflow-hidden bg-white">
      <Smoke intensity="soft" className="opacity-40" />
      <div className="relative z-[1] mx-auto w-full max-w-[1680px] px-5 py-28 md:px-10 md:py-36 lg:px-14">
        <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
          <SectionEyebrow className="mx-auto max-w-[22rem]">
            {finalCta.text}
          </SectionEyebrow>
          <h2 className="type-display mt-10 text-[clamp(3.5rem,10vw,7.5rem)] text-[color:var(--ink)]">
            {finalCta.title}
          </h2>
          <Link
            href={finalCta.cta.href}
            className="ripple-rect ripple-rect--on-dark type-nav mt-14 inline-flex items-center bg-[color:var(--ink)] px-10 py-4 text-white"
          >
            <span className="relative z-[1]">{finalCta.cta.label}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
