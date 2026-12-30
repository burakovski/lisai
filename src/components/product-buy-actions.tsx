"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { BuyButton } from "@/components/buy-button";

export function ProductBuyActions({
  slug,
  variant = "inline",
}: {
  slug: string;
  /** inline — кнопки в потоке; sticky — всегда нижняя панель на ≤639 */
  variant?: "inline" | "sticky";
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (variant !== "sticky") return;
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [variant]);

  if (variant === "inline") {
    return (
      <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10.25rem),1fr))] gap-3">
        <BuyButton slug={slug} label="Купить" className="w-full px-7 py-3.5" />
        <AddToCartButton
          slug={slug}
          label="В корзину"
          variant="outline"
          className="w-full shrink-0"
        />
      </div>
    );
  }

  if (!mounted || !isMobile) return null;

  return createPortal(
    <div
      className="product-buy-bar fixed inset-x-0 bottom-0 z-[60] border-t border-[color:var(--line)] bg-white px-3 py-3"
      style={{
        paddingRight: "calc(0.75rem + var(--scroll-lock-pad, 0px))",
      }}
    >
      <div className="mx-auto flex max-w-[1680px] gap-3 xs:grid xs:grid-cols-2">
        <BuyButton
          slug={slug}
          label="Купить"
          className="w-auto shrink-0 px-3 py-3.5 xs:min-w-0 xs:w-full"
        />
        <AddToCartButton
          slug={slug}
          label="В корзину"
          variant="outline"
          className="min-w-0 flex-1 xs:w-full"
        />
      </div>
    </div>,
    document.body,
  );
}
