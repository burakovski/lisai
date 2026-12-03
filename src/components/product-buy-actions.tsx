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
      <div className="mt-6 grid grid-cols-2 gap-3">
        <BuyButton slug={slug} label="Купить" className="w-full px-7 py-3.5" />
        <AddToCartButton
          slug={slug}
          label="В корзину"
          variant="outline"
          className="w-full"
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
      <div className="mx-auto grid max-w-[1680px] grid-cols-2 gap-3 max-[340px]:flex">
        <BuyButton
          slug={slug}
          label="Купить"
          className="min-w-0 w-full px-3 py-3.5 max-[340px]:w-auto max-[340px]:shrink-0"
        />
        <AddToCartButton
          slug={slug}
          label="В корзину"
          variant="outline"
          className="min-w-0 w-full max-[340px]:flex-1"
        />
      </div>
    </div>,
    document.body,
  );
}
