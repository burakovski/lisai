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
      id="site-footer"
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

      <div
        id="site-footer-panel"
        className="relative z-[1] mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-between gap-16 px-5 py-16 md:px-10 md:py-20 lg:px-14 lg:py-24"
      >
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
          id="site-footer-nav"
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
            <div className="mt-5 flex items-center gap-3 text-[color:var(--ink)]">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="grid h-11 w-11 place-items-center border border-[color:var(--ink)] transition hover:bg-[color:var(--ink)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4.61.24 1.05.52 1.51.98.46.46.74.9.98 1.51.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43-.24.61-.52 1.05-.98 1.51-.46.46-.9.74-1.51.98-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4-.61-.24-1.05-.52-1.51-.98-.46-.46-.74-.9-.98-1.51-.16-.46-.35-1.26-.4-2.43C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43.24-.61.52-1.05.98-1.51.46-.46.9-.74 1.51-.98.46-.16 1.26-.35 2.43-.4C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.71-2.13 1.38S.93 3.35.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.71 1.46 1.38 2.13s1.34 1.08 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.71 2.13-1.38s1.08-1.34 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.71-1.46-1.38-2.13S19.65.93 18.86.63C18.1.33 17.22.13 15.95.07 14.67.01 14.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm6.41-10.85a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z" />
                </svg>
              </a>
              <a
                href={site.telegram}
                target="_blank"
                rel="noreferrer"
                className="grid h-11 w-11 place-items-center border border-[color:var(--ink)] transition hover:bg-[color:var(--ink)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                aria-label="Telegram"
                title="Telegram"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M9.78 14.85 9.6 18.4c.36 0 .52-.16.72-.34l1.73-1.66 3.58 2.63c.66.36 1.13.17 1.31-.61l2.38-11.18c.24-1.08-.39-1.5-1.03-1.24L4.2 10.67c-1.05.41-1.04.99-.18 1.25l3.6 1.12 8.35-5.26c.39-.24.75-.11.46.15l-6.65 6.92z" />
                </svg>
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="grid h-11 w-11 place-items-center border border-[color:var(--ink)] transition hover:bg-[color:var(--ink)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)]"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M12.04 2c-5.46 0-9.91 4.43-9.91 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.9-4.44 9.9-9.9C21.94 6.43 17.5 2 12.04 2zm5.8 14.13c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.78-4.17-4.93-4.36-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.45.27-.29.59-.36.79-.36h.57c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.13.08.74-.16 1.42z" />
                </svg>
              </a>
            </div>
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
