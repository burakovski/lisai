"use client";

import { useRouter } from "next/navigation";
import { flushSync } from "react-dom";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function BuyButton({
  slug,
  className,
  label = "Купить",
}: {
  slug: string;
  className?: string;
  label?: string;
}) {
  const { items, buyNow } = useCart();
  const router = useRouter();

  return (
    <button
      type="button"
      className={cn(
        "ripple-rect ripple-rect--on-dark type-nav inline-flex items-center justify-center border border-[color:var(--accent)] bg-[color:var(--accent)] px-5 py-3 text-white",
        className,
      )}
      onClick={() => {
        const qty = items.find((i) => i.slug === slug)?.qty ?? 1;
        flushSync(() => {
          buyNow(slug, qty);
        });
        router.push("/checkout");
      }}
    >
      <span className="relative z-[1] whitespace-nowrap">{label}</span>
    </button>
  );
}
