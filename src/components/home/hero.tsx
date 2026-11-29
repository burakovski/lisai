import Image from "next/image";
import Link from "next/link";
import { Smoke } from "@/components/smoke";
import { homeContent } from "@/data/home";

export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-white">
      {/* Photo plane — soft left mask into page white (no overlay seam) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[72%] md:block"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.04) 10%, rgba(0,0,0,0.18) 22%, rgba(0,0,0,0.4) 36%, rgba(0,0,0,0.7) 52%, rgba(0,0,0,0.92) 68%, #000 82%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.04) 10%, rgba(0,0,0,0.18) 22%, rgba(0,0,0,0.4) 36%, rgba(0,0,0,0.7) 52%, rgba(0,0,0,0.92) 68%, #000 82%)",
        }}
      >
        <Image
          src="/images/margarita-v2.webp"
          alt="Маргарита Лисай"
          fill
          priority
          className="reveal-soft object-cover object-[48%_16%]"
          sizes="75vw"
          style={{ imageOrientation: "none" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-white/80 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/18 via-white/6 to-transparent" />
        <Smoke className="opacity-20" intensity="soft" tone="light" />
      </div>

      {/* Mobile */}
      <div className="relative h-[54svh] md:hidden">
        <Image
          src="/images/margarita-v2.webp"
          alt="Маргарита Лисай"
          fill
          priority
          className="object-cover object-[50%_18%]"
          sizes="100vw"
          style={{ imageOrientation: "none" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/12 via-transparent to-white" />
        <Smoke className="opacity-25" intensity="soft" tone="light" />
      </div>

      <div className="relative z-[2] mx-auto flex max-w-[1680px] flex-col justify-end px-5 pb-14 pt-4 md:min-h-[100svh] md:justify-between md:px-10 md:pb-16 md:pt-28 lg:px-14">
        <div className="reveal max-w-[40rem] md:max-w-[44rem] md:pt-16">
          <h1
            className="type-display text-[clamp(3.5rem,9vw,7.5rem)] text-[color:var(--ink)]"
            style={{ lineHeight: 0.98 }}
          >
            {hero.brand}
          </h1>
          <p className="type-lead mt-7 max-w-[28rem] text-[clamp(1.25rem,2.2vw,1.75rem)] text-[color:var(--ink)]">
            {hero.h1}
          </p>
          <p className="type-body-caps mt-5 max-w-[26rem] text-[color:var(--ink-soft)]">
            {hero.lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={hero.cta.href}
              className="ripple-rect ripple-rect--on-dark type-nav inline-flex items-center bg-[color:var(--ink)] px-7 py-3.5 text-white"
            >
              <span className="relative z-[1]">{hero.cta.label}</span>
            </Link>
            <Link
              href={hero.secondary.href}
              className="ripple-rect type-nav inline-flex items-center border border-[color:var(--ink)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]"
            >
              <span className="relative z-[1]">{hero.secondary.label}</span>
            </Link>
          </div>
        </div>

        <blockquote className="reveal-delay mt-12 max-w-[28rem] border-l border-[color:var(--ink)]/25 pl-5 md:mt-0 md:mb-6 md:max-w-[30rem] md:self-start">
          <p className="type-lead text-[clamp(1.2rem,2vw,1.55rem)] text-[color:var(--ink-soft)]">
            «{hero.quote}»
          </p>
        </blockquote>
      </div>
    </section>
  );
}
