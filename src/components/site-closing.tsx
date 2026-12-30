"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeContent } from "@/data/home";
import { loveAccent } from "@/lib/love-accent";

export function SiteClosing() {
  const pathname = usePathname();
  const { closing } = homeContent;

  const isProduct =
    pathname.startsWith("/catalog/") && pathname !== "/catalog";
  const isMoment = pathname === "/cart" || pathname === "/checkout";

  const config = isMoment
    ? closing.moment
    : isProduct
      ? closing.product
      : closing.default;

  const defaultConfig = closing.default;
  const showCta = !isProduct && !isMoment;

  return (
    <section
      aria-label="Приглашение"
      className="relative border-t border-[color:var(--line)] bg-white"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 py-16 md:px-10 md:py-20 lg:px-14 lg:py-24">
        <div className="max-w-4xl">
          <h2 className="type-display text-[clamp(3.25rem,9vw,7rem)] leading-[0.92] text-[color:var(--ink)]">
            {loveAccent(config.title)}
          </h2>
          {config.paragraphs.map((p) => (
            <p
              key={p}
              className="type-lead-lg mt-6 max-w-2xl text-[color:var(--ink-soft)] first:mt-8"
            >
              {loveAccent(p)}
            </p>
          ))}
          {showCta ? (
            <Link
              href={defaultConfig.cta.href}
              className="ripple-rect ripple-rect--on-dark type-nav mt-10 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-8 py-4 text-white md:w-auto"
            >
              <span className="relative z-[1] whitespace-nowrap">
                {defaultConfig.cta.label}
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}