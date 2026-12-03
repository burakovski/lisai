"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "lm-cookie-consent";

type ConsentValue = "all" | "necessary";

function readConsent(): ConsentValue | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "all" || raw === "necessary") return raw;
  } catch {
    /* private mode */
  }
  return null;
}

function writeConsent(value: ConsentValue) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* private mode */
  }
  window.dispatchEvent(
    new CustomEvent("lm:cookie-consent", { detail: { value } }),
  );
}

const buttonClass =
  "ripple-rect type-nav inline-flex w-full items-center justify-center whitespace-nowrap border border-[color:var(--accent)] bg-transparent px-7 py-3.5 text-[color:var(--ink)]";

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (readConsent() === null) setOpen(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (open) root.dataset.cookieBanner = "open";
    else delete root.dataset.cookieBanner;
    return () => {
      delete root.dataset.cookieBanner;
    };
  }, [open]);

  function choose(value: ConsentValue) {
    writeConsent(value);
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-text"
      className={cn(
        "pointer-events-auto fixed z-[60] border border-[color:var(--ink)] bg-[color:var(--paper)] p-5 shadow-none",
        /* ≤767: full width, flush bottom — non-modal, no overlay */
        "inset-x-0 bottom-0 w-full",
        /* ≥768: width from button row, floating bottom-right */
        "md:inset-x-auto md:bottom-5 md:right-5 md:w-max md:max-w-[calc(100vw-2.5rem)]",
      )}
    >
      {/* Text tracks button-row width on desktop (w-0 min-w-full). */}
      <div className="md:w-0 md:min-w-full">
        <div className="flex items-baseline justify-between gap-4">
          <p
            id="cookie-consent-title"
            className="type-eyebrow !leading-[1.25] text-[color:var(--ink)]"
          >
            Этот сайт использует cookie
          </p>
          <Link
            href="/cookies"
            className="shrink-0 text-[0.95rem] leading-relaxed text-[color:var(--accent)] underline-offset-2 transition hover:underline md:text-[1.05rem]"
          >
            Подробнее
          </Link>
        </div>
        <p
          id="cookie-consent-text"
          className="mt-3 text-[0.95rem] leading-relaxed text-[color:var(--ink-soft)] md:text-[1.05rem]"
        >
          Cookie помогают сайту работать лучше и делать ваше пребывание здесь
          комфортнее. Мы также используем Яндекс.Метрику для анализа
          посещаемости.
        </p>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 md:inline-grid md:w-max md:grid-cols-2">
        <button
          type="button"
          onClick={() => choose("all")}
          className={buttonClass}
        >
          <span className="relative z-[1]">Принять все</span>
        </button>
        <button
          type="button"
          onClick={() => choose("necessary")}
          className={buttonClass}
        >
          <span className="relative z-[1]">Только необходимые</span>
        </button>
      </div>
    </div>
  );
}
