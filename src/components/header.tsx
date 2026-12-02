"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  /** After hero leaves — fixed white bar appears */
  const [pinned, setPinned] = useState(!isHome);
  const [pinVisible, setPinVisible] = useState(!isHome);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setPinned(true);
      setPinVisible(true);
      return;
    }

    const hero = document.getElementById("hero");
    if (!hero) {
      setPinned(false);
      setPinVisible(false);
      return;
    }

    const sync = () => {
      setPinned(hero.getBoundingClientRect().bottom <= 0);
    };
    sync();

    const io = new IntersectionObserver(
      ([entry]) => setPinned(!entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(hero);
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", sync);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setPinVisible(true);
      return;
    }
    if (!pinned) {
      setPinVisible(false);
      return;
    }
    setPinVisible(false);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setPinVisible(true));
    });
    return () => cancelAnimationFrame(id);
  }, [pinned, isHome]);

  useEffect(() => {
    if (!open) return;
    const sb = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    if (sb > 0) document.body.style.paddingRight = `${sb}px`;
    document.documentElement.style.setProperty(
      "--scroll-lock-pad",
      sb > 0 ? `${sb}px` : "0px",
    );
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
      document.documentElement.style.setProperty("--scroll-lock-pad", "0px");
    };
  }, [open]);

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-50 border-b transition-[transform,opacity,border-color,box-shadow,background-color] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
        pinned
          ? cn(
              "fixed border-[color:var(--line)] bg-white",
              pinVisible
                ? "translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-6 opacity-0",
            )
          : "absolute border-transparent bg-transparent shadow-none",
      )}
      style={{ paddingRight: "var(--scroll-lock-pad, 0px)" }}
    >
      <div className="relative z-[2] mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 py-5 md:px-10 lg:px-14">
        <Link href="/" className="min-w-0">
          <span className="type-nav text-[color:var(--ink)] md:text-[17px]">
            {site.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "type-nav relative px-3 py-2 transition-opacity after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-[color:var(--ink)] after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100",
                  active
                    ? "text-[color:var(--ink)] after:scale-x-100"
                    : "text-[color:var(--ink-soft)] opacity-70 hover:opacity-100",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            aria-label={count > 0 ? `Корзина (${count})` : "Корзина"}
            className="ripple-rect ripple-rect--on-dark type-nav inline-flex items-center border border-[color:var(--accent)] bg-[color:var(--accent)] p-2.5 text-white md:px-4 md:py-2.5"
          >
            <span className="relative z-[1] inline-flex items-center">
              <ShoppingBag className="h-5 w-5 md:hidden" strokeWidth={1.75} aria-hidden />
              <span className="hidden md:inline">
                Корзина
                {count > 0 && (
                  <span className="ml-1 opacity-70">({count})</span>
                )}
              </span>
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] leading-none text-[color:var(--accent)] md:hidden">
                  {count}
                </span>
              )}
            </span>
          </Link>
          <button
            type="button"
            className="relative z-[3] inline-flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label={open ? "Закрыть меню" : "Меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex flex-col gap-1.5">
              <span
                className={cn(
                  "block h-px w-5 bg-[color:var(--ink)] transition-transform duration-300",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-px w-5 bg-[color:var(--ink)] transition-transform duration-300",
                  open && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-[1] flex flex-col bg-white px-5 pb-10 pt-24 transition-[opacity,visibility] duration-300 md:px-10 lg:hidden",
          open
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
        aria-hidden={!open}
      >
        <nav className="mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-center gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="type-title border-b border-[color:var(--line)] py-4 text-[clamp(1.75rem,6vw,2.5rem)] text-[color:var(--ink)] transition-[border-color] duration-300 hover:border-[color:var(--ink)]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="type-title border-b border-[color:var(--line)] py-4 text-[clamp(1.75rem,6vw,2.5rem)] text-[color:var(--ink)] transition-[border-color] duration-300 hover:border-[color:var(--ink)]"
          >
            Личный кабинет
          </Link>
        </nav>
      </div>
    </header>
  );
}
