"use client";

import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { useChromeVisible } from "@/hooks/use-chrome-visible";
import { cn } from "@/lib/utils";

export function Messengers() {
  const pathname = usePathname();
  const { pastHero, visible, animateEnter, animKey } = useChromeVisible();
  const isProductPage = /^\/catalog\/[^/]+$/.test(pathname);

  if (isProductPage) return null;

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
        href={site.instagram}
        target="_blank"
        rel="noreferrer"
        className="grid h-11 w-11 place-items-center border border-[color:var(--line)] bg-white/90 text-[color:var(--ink)] backdrop-blur transition hover:border-[color:var(--ink)]"
        aria-label="Instagram"
        title="Instagram"
        tabIndex={visible ? undefined : -1}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
          <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4.61.24 1.05.52 1.51.98.46.46.74.9.98 1.51.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43-.24.61-.52 1.05-.98 1.51-.46.46-.9.74-1.51.98-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4-.61-.24-1.05-.52-1.51-.98-.46-.46-.74-.9-.98-1.51-.16-.46-.35-1.26-.4-2.43C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43.24-.61.52-1.05.98-1.51.46-.46.9-.74 1.51-.98.46-.16 1.26-.35 2.43-.4C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.71-2.13 1.38S.93 3.35.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.71 1.46 1.38 2.13s1.34 1.08 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.71 2.13-1.38s1.08-1.34 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.71-1.46-1.38-2.13S19.65.93 18.86.63C18.1.33 17.22.13 15.95.07 14.67.01 14.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm6.41-10.85a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z" />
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
