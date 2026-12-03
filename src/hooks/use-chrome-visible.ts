"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { PAGE_READY_EVENT } from "@/lib/scroll-memory";

function heroIsPast() {
  const hero = document.getElementById("hero");
  // Detached/remounting nodes report empty rects (bottom === 0) — must not pin.
  if (!hero?.isConnected) return false;
  return hero.getBoundingClientRect().bottom <= 0;
}

/**
 * Fixed chrome (header on home / messengers):
 * - Home: after hero; hide when footer panel enters (header + messengers)
 * - Other pages: header always fixed/visible; messengers hide near footer
 */
export function useChromeVisible() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(!isHome);
  const [footerPanelInView, setFooterPanelInView] = useState(false);
  /** After first hide (or home reveal) — allow enter keyframes */
  const [animateEnter, setAnimateEnter] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const visible = pastHero && !footerPanelInView;

  useLayoutEffect(() => {
    if (!isHome) {
      setPastHero(true);
      setAnimateEnter(false);
      return;
    }

    // Clear pin from previous route until the live hero can be measured.
    setPastHero(false);

    const measureHero = () => {
      setPastHero(heroIsPast());
    };

    let io: IntersectionObserver | null = null;
    const attachIo = () => {
      io?.disconnect();
      const hero = document.getElementById("hero");
      if (!hero?.isConnected) return;
      io = new IntersectionObserver(
        ([entry]) => {
          if (!(entry.target instanceof Element) || !entry.target.isConnected) {
            return;
          }
          setPastHero(!entry.isIntersecting);
        },
        { threshold: 0 },
      );
      io.observe(hero);
    };

    measureHero();
    attachIo();

    // PageTransition remounts children via fadeKey after this layout pass —
    // re-measure and re-attach for several frames until the new #hero exists.
    let frames = 0;
    let raf = 0;
    const tick = () => {
      measureHero();
      attachIo();
      frames += 1;
      if (frames < 12) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onReady = () => {
      measureHero();
      attachIo();
    };

    window.addEventListener("scroll", measureHero, { passive: true });
    window.addEventListener("resize", measureHero, { passive: true });
    window.addEventListener(PAGE_READY_EVENT, onReady);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener("scroll", measureHero);
      window.removeEventListener("resize", measureHero);
      window.removeEventListener(PAGE_READY_EVENT, onReady);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    const panel = document.getElementById("site-footer-panel");
    if (!panel) {
      setFooterPanelInView(false);
      return;
    }

    const sync = () => {
      const el = document.getElementById("site-footer-panel");
      if (!el?.isConnected) {
        setFooterPanelInView(false);
        return;
      }
      setFooterPanelInView(el.getBoundingClientRect().top < window.innerHeight);
    };
    sync();

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!(entry.target instanceof Element) || !entry.target.isConnected) {
          return;
        }
        setFooterPanelInView(entry.isIntersecting);
      },
      { threshold: 0 },
    );
    io.observe(panel);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener(PAGE_READY_EVENT, sync);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", sync);
      window.removeEventListener(PAGE_READY_EVENT, sync);
    };
  }, [pathname]);

  useEffect(() => {
    setAnimKey((k) => k + 1);
    if (!visible) {
      setAnimateEnter(true);
    }
  }, [visible]);

  return {
    isHome,
    pastHero,
    visible,
    /** Play enter keyframes (false = static show on legal pages) */
    animateEnter,
    animKey,
  };
}
