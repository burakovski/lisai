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

  if (qty > 0) {
    return (
      <div
        className={cn(
          "type-nav inline-flex min-w-[9.5rem] items-center justify-between border border-[color:var(--accent)] bg-transparent text-[color:var(--ink)]",
          className,
        )}
        role="group"
        aria-label="Количество в корзине"
      >
        <button
          type="button"
          className="grid h-full min-h-[3.2rem] w-11 shrink-0 place-items-center transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
          aria-label="Уменьшить"
          onClick={() => setQty(slug, qty - 1)}
        >
          −
        </button>
        <span className="min-w-[2rem] flex-1 text-center tabular-nums">
          {qty}
        </span>
        <button
          type="button"
          className="grid h-full min-h-[3.2rem] w-11 shrink-0 place-items-center transition-colors duration-150 hover:text-[color:var(--accent)] active:bg-[#eacfd6] active:text-[color:var(--ink)]"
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
      className={cn(
        "ripple-rect type-nav inline-flex items-center justify-center border border-[color:var(--accent)] px-7 py-3.5",
        variant === "solid"
          ? "ripple-rect--on-dark bg-[color:var(--accent)] text-white"
          : "bg-transparent text-[color:var(--ink)]",
        className,
      )}
      onClick={() => add(slug)}
    >
      <span className="relative z-[1]">{label}</span>
    </button>
  );
}
