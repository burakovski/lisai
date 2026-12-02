"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Smoke } from "@/components/smoke";
import { site } from "@/data/site";
import { loveAccent } from "@/lib/love-accent";
import { cn } from "@/lib/utils";

const navPrimary = [
  { href: "/", label: "Главная" },
  { href: "/#margarita", label: "О Маргарите" },
  { href: "/catalog/orakul-lyubvi", label: "Оракул" },
  { href: "/catalog", label: "Каталог" },
  { href: "/blog", label: "Новости" },
] as const;

const navInfo = [
  { href: "/delivery", label: "Доставка и оплата" },
  { href: "/contacts", label: "Контакты" },
  { href: "/#faq", label: "Частые вопросы" },
] as const;

const navDocs = [
  { href: "/privacy", label: "Политика конфиденциальности" },
  { href: "/offer", label: "Публичная оферта" },
  { href: "/cookies", label: "Положение о cookie" },
] as const;

export function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer
      ref={rootRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden border-t border-[color:var(--line)] bg-white"
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[70%] transition-opacity duration-[1.4s] ease-out",
          inView ? "opacity-100" : "opacity-30",
        )}
        style={{
          maskImage:
            "linear-gradient(to top, #000 0%, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.35) 65%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, #000 0%, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.35) 65%, transparent 100%)",
        }}
        aria-hidden
      >
        <Smoke intensity="medium" tone="light" className="opacity-70" />
      </div>

      <div className="relative z-[1] mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-between gap-16 px-5 py-16 md:px-10 md:py-20 lg:px-14 lg:py-24">
        {/* Верх — финальное послание */}
        <div
          className={cn(
            "max-w-4xl transition-[opacity,transform] duration-1000 ease-out",
            inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
          )}
        >
          <h2 className="type-display text-[clamp(3.25rem,9vw,7rem)] leading-[0.92] text-[color:var(--ink)]">
            Вернись к источнику {loveAccent("ЛЮБВИ")}
          </h2>
          <p className="type-lead mt-8 max-w-2xl text-[clamp(1.1rem,1.8vw,1.45rem)] text-[color:var(--ink-soft)]">
            {loveAccent(
              "С каким бы вопросом ты ни обратился к Оракулу, он всегда направит тебя в самый центр источника ЛЮБВИ.",
            )}
          </p>
          <Link
            href="/catalog/orakul-lyubvi"
            className="ripple-rect ripple-rect--on-dark type-nav mt-10 inline-flex w-full items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-8 py-4 text-white md:w-auto"
          >
            <span className="relative z-[1]">Познакомиться с Оракулом</span>
          </Link>
        </div>

        {/* Центр — навигация и контакты */}
        <nav
          aria-label="Подвал"
          className={cn(
            "grid gap-12 border-t border-[color:var(--ink)]/15 pt-12 transition-[opacity,transform] duration-1000 delay-150 ease-out sm:grid-cols-2 lg:grid-cols-4 lg:gap-16",
            inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
          )}
        >
          <div>
            <p className="type-eyebrow text-[color:var(--ink)]">Навигация</p>
            <div className="mt-3 h-px w-full bg-[color:var(--ink)]" aria-hidden />
            <ul className="mt-5 space-y-3">
              {navPrimary.map((item, i) => (
                <li
                  key={item.href}
                  className={cn(
                    "transition-[opacity,transform] duration-700 ease-out",
                    inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0",
                  )}
                  style={{ transitionDelay: inView ? `${220 + i * 50}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    className="type-nav text-[color:var(--ink-soft)] transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="type-eyebrow text-[color:var(--ink)]">Информация</p>
            <div className="mt-3 h-px w-full bg-[color:var(--ink)]" aria-hidden />
            <ul className="mt-5 space-y-3">
              {navInfo.map((item, i) => (
                <li
                  key={item.href}
                  className={cn(
                    "transition-[opacity,transform] duration-700 ease-out",
                    inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0",
                  )}
                  style={{ transitionDelay: inView ? `${280 + i * 50}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    className="type-nav text-[color:var(--ink-soft)] transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="type-eyebrow text-[color:var(--ink)]">Связаться</p>
            <div className="mt-3 h-px w-full bg-[color:var(--ink)]" aria-hidden />
            <ul className="type-nav mt-5 space-y-3 text-[color:var(--ink-soft)]">
              <li>
                <a
                  href={site.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                >
                  Telegram
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                >
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="type-eyebrow text-[color:var(--ink)]">Документы</p>
            <div className="mt-3 h-px w-full bg-[color:var(--ink)]" aria-hidden />
            <ul className="mt-5 space-y-3">
              {navDocs.map((item, i) => (
                <li
                  key={item.href}
                  className={cn(
                    "transition-[opacity,transform] duration-700 ease-out",
                    inView
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0",
                  )}
                  style={{ transitionDelay: inView ? `${340 + i * 50}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    className="type-nav text-[color:var(--ink-soft)] transition hover:text-[color:var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Низ */}
        <div
          className={cn(
            "flex flex-col gap-8 border-t border-[color:var(--line)] pt-6 transition-opacity duration-1000 delay-300 lg:flex-row lg:items-end lg:justify-between lg:gap-4",
            inView ? "opacity-100" : "opacity-0",
          )}
        >
          <p className="type-eyebrow text-[color:var(--muted)]">
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="type-eyebrow text-[color:var(--muted)]">
            Тишина · Присутствие · Любовь
          </p>
        </div>
      </div>
    </footer>
  );
}
