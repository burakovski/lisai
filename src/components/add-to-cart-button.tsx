"use client";

import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  slug,
  className,
  label = "В корзину",
  variant = "solid",
}: {
  slug: string;
  className?: string;
  label?: string;
  variant?: "solid" | "outline";
}) {
  const { items, add, setQty } = useCart();
  const qty = items.find((i) => i.slug === slug)?.qty ?? 0;

  const shellClass = cn(
    "type-nav inline-flex w-full items-center border border-[color:var(--accent)]",
    variant === "solid"
      ? "ripple-rect ripple-rect--on-dark bg-[color:var(--accent)] text-white"
      : "bg-transparent text-[color:var(--ink)]",
    className,
  );

  if (qty > 0) {
    return (
      <div
        className={cn(shellClass, "items-stretch justify-between")}
        role="group"
        aria-label="Количество в корзине"
      >
        <button
          type="button"
          className="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
          aria-label="Уменьшить"
          onClick={() => setQty(slug, qty - 1)}
        >
          −
        </button>
        <span className="flex min-w-[2rem] flex-1 items-center justify-center tabular-nums">
          {qty}
        </span>
        <button
          type="button"
          className="grid w-11 shrink-0 place-items-center py-3.5 transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
          aria-label="Увеличить"
          onClick={() => setQty(slug, qty + 1)}
        >
          +
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      className={cn("ripple-rect justify-center px-7 py-3.5", shellClass)}
      onClick={() => add(slug)}
    >
      <span className="relative z-[1] whitespace-nowrap">{label}</span>
    </button>
  );
}
