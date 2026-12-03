"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { useChromeVisible } from "@/hooks/use-chrome-visible";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const { isHome, pastHero, visible, animateEnter, animKey } = useChromeVisible();
  const overDark = pathname === "/contacts";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isHome && !visible) setOpen(false);
  }, [isHome, visible]);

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
        "inset-x-0 top-0 z-50 border-b",
        overDark
          ? "fixed border-transparent bg-transparent shadow-none"
          : isHome
            ? pastHero
              ? cn(
                  "fixed border-[color:var(--line)] bg-white",
                  visible
                    ? animateEnter
                      ? "chrome-header-in"
                      : "opacity-100"
                    : "chrome-header-out",
                )
              : "header-hero-fade absolute border-transparent bg-transparent shadow-none"
            : "fixed border-[color:var(--line)] bg-white",
      )}
      style={{ paddingRight: "var(--scroll-lock-pad, 0px)" }}
      key={
        overDark
          ? "hdr-contacts"
          : isHome
            ? pastHero
              ? `hdr-${visible}-${animKey}`
              : "hdr-hero"
            : "hdr-static"
      }
    >
      <div className="relative z-[2] mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 py-5 md:px-10 lg:px-14">
        <Link href="/" className="min-w-0 shrink-0" aria-label={site.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/logo.svg"
            alt={site.name}
            width={684}
            height={231}
            className={cn("h-11 w-auto", overDark && !open && "brightness-0 invert")}
            decoding="async"
          />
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
                  "type-nav relative px-3 py-2 transition-opacity after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100",
                  overDark
                    ? cn(
                        "after:bg-white",
                        active
                          ? "text-white after:scale-x-100"
                          : "text-white/70 hover:text-white hover:opacity-100",
                      )
                    : cn(
                        "after:bg-[color:var(--ink)]",
                        active
                          ? "text-[color:var(--ink)] after:scale-x-100"
                          : "text-[color:var(--ink-soft)] opacity-70 hover:opacity-100",
                      ),
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="grid justify-items-end">
            <div
              className="type-nav col-start-1 row-start-1 inline-flex items-stretch border border-transparent p-0"
              aria-hidden
            >
              <span className="invisible inline-flex items-center p-2.5 md:px-4 md:py-2.5">
                <ShoppingBag className="h-5 w-5 md:hidden" strokeWidth={1.75} />
                <span className="hidden md:inline">Корзина</span>
              </span>
              <span className="invisible size-[calc(1.25em+1.25rem)] flex-none" />
            </div>
            <Link
              href="/cart"
              aria-label={count > 0 ? `Корзина (${count})` : "Корзина"}
              className="ripple-rect ripple-rect--on-dark type-nav col-start-1 row-start-1 inline-flex items-stretch justify-self-end border border-[color:var(--accent)] bg-[color:var(--accent)] p-0 text-white"
            >
              <span className="relative z-[1] inline-flex items-center p-2.5 md:px-4 md:py-2.5">
                <ShoppingBag className="h-5 w-5 md:hidden" strokeWidth={1.75} aria-hidden />
                <span className="hidden md:inline">Корзина</span>
              </span>
              <span
                className={cn(
                  "relative z-[1] grid h-[calc(1.25em+1.25rem)] flex-none place-items-center overflow-hidden bg-[color:var(--ink)] type-nav leading-none text-white transition-[width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  count > 0
                    ? "w-[calc(1.25em+1.25rem)] opacity-100"
                    : "w-0 opacity-0",
                )}
                aria-hidden={count === 0}
              >
                {count > 0 ? count : "\u00a0"}
              </span>
            </Link>
          </div>
          <button
            type="button"
            className="relative z-[3] inline-flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label={open ? "Закрыть меню" : "Меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={cn(
                "flex flex-col gap-1.5 will-change-transform",
                open && "menu-icon-spin",
              )}
            >
              <span
                className={cn(
                  "block h-px w-5 transition-transform duration-300",
                  overDark && !open ? "bg-white" : "bg-[color:var(--ink)]",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-px w-5 transition-transform duration-300",
                  overDark && !open ? "bg-white" : "bg-[color:var(--ink)]",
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
        <nav className="mx-auto flex w-full max-w-[1680px] flex-1 flex-col justify-end gap-2">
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
