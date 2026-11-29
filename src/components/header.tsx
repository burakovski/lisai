"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/data/site";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "z-40",
        isHome
          ? "absolute inset-x-0 top-0"
          : "sticky top-0 border-b border-[color:var(--line)] bg-white/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-5 py-5 md:px-10 lg:px-14">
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
                  "ripple-rect type-nav px-3 py-2 transition-opacity",
                  active
                    ? "text-[color:var(--ink)]"
                    : "text-[color:var(--ink-soft)] opacity-70 hover:opacity-100",
                )}
              >
                <span className="relative z-[1]">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="ripple-rect ripple-rect--on-dark type-nav inline-flex items-center border border-transparent bg-[color:var(--ink)] px-4 py-2.5 text-white hover:border-[color:var(--ink)]"
          >
            <span className="relative z-[1]">
              Корзина
              {count > 0 && (
                <span className="ml-1 opacity-70">({count})</span>
              )}
            </span>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label="Меню"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-px w-5 bg-[color:var(--ink)]" />
              <span className="block h-px w-5 bg-[color:var(--ink)]" />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[color:var(--line)] bg-white/95 px-5 py-4 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="type-nav px-2 py-3 text-[color:var(--ink)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="type-nav px-2 py-3 text-[color:var(--ink)]"
            >
              Личный кабинет
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
