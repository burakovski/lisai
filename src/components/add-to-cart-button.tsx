"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  slug,
  className,
  label = "В корзину",
}: {
  slug: string;
  className?: string;
  label?: string;
}) {
  const { add } = useCart();
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      className={cn(
        "ripple-rect ripple-rect--on-dark type-nav inline-flex items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-5 py-3 text-white",
        className,
      )}
      onClick={() => {
        add(slug);
        setDone(true);
        window.setTimeout(() => setDone(false), 1600);
      }}
    >
      <span className="relative z-[1]">{done ? "Добавлено" : label}</span>
    </button>
  );
}
