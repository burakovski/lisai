import Image from "next/image";
import Link from "next/link";
import { Smoke } from "@/components/smoke";
import { homeContent } from "@/data/home";
import { loveAccent } from "@/lib/love-accent";

export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section
      id="hero"
      className="relative isolate min-h-[100svh] overflow-x-hidden bg-white md:[@media(max-height:820px)]:min-h-0"
    >
      {/* Desktop photo plane */}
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
          src="/images/margarita-v2.avif"
          alt="Маргарита Лисай"
          fill
          priority
          quality={70}
          className="reveal-soft object-cover object-[48%_16%]"
          sizes="(min-width: 768px) 72vw, 1px"
          style={{ imageOrientation: "none" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-white/80 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/18 via-white/6 to-transparent" />
        <Smoke className="opacity-20" intensity="soft" tone="light" />
      </div>

      {/* Mobile: photo fills first viewport only; quote scrolls below */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] md:hidden">
        <Image
          src="/images/margarita-v2.avif"
          alt="Маргарита Лисай"
          fill
          priority
          quality={70}
          className="object-cover object-[50%_18%]"
          sizes="(max-width: 767px) 100vw, 1px"
          style={{ imageOrientation: "none" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/40 to-white" />
        <Smoke className="opacity-20" intensity="soft" tone="light" />
      </div>

      <div className="relative z-[2]">
        <div className="mx-auto flex min-h-[100svh] max-w-[1680px] flex-col justify-end px-5 pb-10 pt-[120px] md:justify-between md:px-10 md:pb-16 md:pt-28 lg:px-14 md:[@media(max-height:820px)]:min-h-0 md:[@media(max-height:820px)]:justify-start md:[@media(max-height:820px)]:pb-16">
          <div className="reveal w-full max-w-[40rem] shrink-0 md:max-w-[min(36rem,38vw)] md:pt-16">
            <h1
              className="type-display text-[clamp(3.25rem,14vw,9.5rem)] text-[color:var(--ink)] md:text-[clamp(3.5rem,7.5vw,8rem)]"
              style={{ lineHeight: 0.98 }}
            >
              Маргарита Лисай
            </h1>
            <p className="mt-5 hidden max-w-[32rem] text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:mt-7 md:block md:text-[1.05rem]">
              {loveAccent(hero.lead)}
            </p>
            <div className="mt-2.5 max-w-[32rem] md:mt-3">
              <p className="type-body-caps text-[color:var(--ink-soft)]">
                {hero.leadExtra}
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-8">
              <Link
                href={hero.cta.href}
                className="ripple-rect ripple-rect--on-dark type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-7 py-3.5 text-white sm:w-auto"
              >
                <span className="relative z-[1]">{hero.cta.label}</span>
              </Link>
              <Link
                href={hero.secondary.href}
                className="ripple-rect type-nav inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)] sm:w-auto"
              >
                <span className="relative z-[1]">{hero.secondary.label}</span>
              </Link>
            </div>
          </div>

          <blockquote className="reveal-delay mt-[4.5rem] hidden max-w-[28rem] shrink-0 border-l border-[color:var(--ink)]/25 pl-5 md:mt-24 md:mb-6 md:block md:max-w-[30rem] md:self-start">
            <p className="type-lead text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]">
              «{hero.quote}»
            </p>
          </blockquote>
        </div>

        <div className="mx-auto max-w-[1680px] px-5 pb-16 pt-6 md:hidden">
          <blockquote className="reveal-delay max-w-[28rem] border-l border-[color:var(--ink)]/25 pl-5">
            <p className="type-lead text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)]">
              «{hero.quote}»
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
