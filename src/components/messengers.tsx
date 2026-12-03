"use client";

import { site } from "@/data/site";
import { useChromeVisible } from "@/hooks/use-chrome-visible";
import { cn } from "@/lib/utils";

export function Messengers() {
  const { pastHero, visible, animateEnter, animKey } = useChromeVisible();

  if (!pastHero) {
    return (
      <div
        className="chrome-dock pointer-events-none fixed right-5 z-50 flex flex-col gap-2 opacity-0"
        aria-hidden
      />
    );
  }

  return (
    <div
      key={`dock-${visible}-${animKey}`}
      className={cn(
        "chrome-dock fixed right-5 z-50 flex flex-col gap-2",
        visible
          ? animateEnter
            ? "chrome-dock-in"
            : "opacity-100"
          : "chrome-dock-out",
      )}
      aria-hidden={!visible}
    >
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="grid h-11 w-11 place-items-center border border-[color:var(--line)] bg-white/90 text-[color:var(--ink)] backdrop-blur transition hover:border-[color:var(--ink)]"
        aria-label="WhatsApp"
        title="WhatsApp"
        tabIndex={visible ? undefined : -1}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
          <path d="M12.04 2c-5.46 0-9.91 4.43-9.91 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.9-4.44 9.9-9.9C21.94 6.43 17.5 2 12.04 2zm5.8 14.13c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.78-4.17-4.93-4.36-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.45.27-.29.59-.36.79-.36h.57c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.13.08.74-.16 1.42z" />
        </svg>
      </a>
      <a
        href={site.telegram}
        target="_blank"
        rel="noreferrer"
        className="grid h-11 w-11 place-items-center border border-[color:var(--line)] bg-white/90 text-[color:var(--ink)] backdrop-blur transition hover:border-[color:var(--ink)]"
        aria-label="Telegram"
        title="Telegram"
        tabIndex={visible ? undefined : -1}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
          <path d="M9.78 14.85 9.6 18.4c.36 0 .52-.16.72-.34l1.73-1.66 3.58 2.63c.66.36 1.13.17 1.31-.61l2.38-11.18c.24-1.08-.39-1.5-1.03-1.24L4.2 10.67c-1.05.41-1.04.99-.18 1.25l3.6 1.12 8.35-5.26c.39-.24.75-.11.46.15l-6.65 6.92z" />
        </svg>
      </a>
    </div>
  );
}
