"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  consumeScrollRestore,
  notifyPageReady,
  readScroll,
  saveScroll,
} from "@/lib/scroll-memory";
import { cn } from "@/lib/utils";

/** Soft page fade + scroll restore for «назад» without smooth jump-to-top. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const [fadeKey, setFadeKey] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onScroll = () => saveScroll(pathname);
    window.addEventListener("scroll", onScroll, { passive: true });
    saveScroll(pathname);
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  /** Capture scroll before Next.js resets it on link click. */
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("a[href]");
      if (!el) return;
      const href = el.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }
      if (href.startsWith("http") && !href.includes(window.location.host)) return;
      saveScroll(pathname);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [pathname]);

  useLayoutEffect(() => {
    if (prevPath.current === pathname) {
      setReady(true);
      notifyPageReady();
      return;
    }

    prevPath.current = pathname;

    const shouldRestore = consumeScrollRestore();
    const restoreY = shouldRestore ? readScroll(pathname) : null;

    window.scrollTo({ top: restoreY ?? 0, left: 0, behavior: "auto" });
    setReady(false);
    setFadeKey((k) => k + 1);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setReady(true);
        // After fadeKey remount + scroll restore — chrome can re-measure #hero
        notifyPageReady();
      });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <div
      key={fadeKey}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        ready ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
      )}
    >
      {children}
    </div>
  );
}
