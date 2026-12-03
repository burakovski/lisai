"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Share } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ProductLightbox } from "@/components/product-lightbox";
import { cn } from "@/lib/utils";

const chromeBtnClass =
  "grid size-11 shrink-0 place-items-center border border-[color:var(--line)] bg-white text-[color:var(--ink)] transition hover:border-[color:var(--ink)]";

export function ProductMobileHero({
  images,
  alt,
  title,
  priceLabel,
}: {
  images: string[];
  alt: string;
  title: string;
  priceLabel: string;
}) {
  const heroRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [compact, setCompact] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [barReady, setBarReady] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const src = images[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const sync = () => {
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) {
        setCompact(false);
        return;
      }
      const visible =
        Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
      setCompact(visible / rect.height < 0.15);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  useEffect(() => {
    if (compact) setBarReady(true);
    setAnimKey((k) => k + 1);
  }, [compact]);

  async function shareProduct() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
    } catch {
      /* user cancel / unsupported */
    }
  }

  if (!src) return null;

  const backBtn = (
    <Link
      href="/catalog"
      aria-label="Назад в каталог"
      className={chromeBtnClass}
    >
      <ArrowLeft className="size-5" strokeWidth={1.5} aria-hidden />
    </Link>
  );

  const shareBtn = (
    <button
      type="button"
      aria-label="Поделиться"
      className={chromeBtnClass}
      onClick={shareProduct}
    >
      <Share className="size-5" strokeWidth={1.5} aria-hidden />
    </button>
  );

  const compactBar =
    mounted &&
    barReady &&
    createPortal(
      <div
        key={`hero-bar-${compact}-${animKey}`}
        className={cn(
          "fixed inset-x-0 top-[5.25rem] z-[55] border-b border-[color:var(--line)] bg-white",
          compact ? "chrome-header-in" : "chrome-header-out pointer-events-none",
        )}
        style={{
          paddingRight: "calc(1rem + var(--scroll-lock-pad, 0px))",
        }}
        aria-hidden={!compact}
      >
        <div className="relative mx-auto flex h-14 max-w-[1680px] items-center justify-between pl-4">
          <div className="relative z-[1]">{backBtn}</div>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-14 text-center">
            <p className="text-sm font-medium leading-tight tracking-[-0.02em] text-[color:var(--ink)]">
              {priceLabel}
            </p>
            <p className="text-sm font-medium leading-tight text-[color:var(--ink)]">
              {title}
            </p>
          </div>
          <div className="relative z-[1]">{shareBtn}</div>
        </div>
      </div>,
      document.body,
    );

  return (
    <>
      <div
        ref={heroRef}
        className="relative aspect-[3/4] w-full overflow-hidden border-b border-[color:var(--line)] bg-[color:var(--paper)]"
      >
        <button
          type="button"
          aria-label="Открыть фото 1"
          className="absolute inset-0 cursor-zoom-in"
          onClick={() => setOpenIndex(0)}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </button>

        <div
          className={cn(
            "absolute top-4 left-4 z-[1] transition-opacity duration-300",
            compact ? "pointer-events-none opacity-0" : "opacity-100",
          )}
        >
          {backBtn}
        </div>
        <div
          className={cn(
            "absolute top-4 right-4 z-[1] transition-opacity duration-300",
            compact ? "pointer-events-none opacity-0" : "opacity-100",
          )}
        >
          {shareBtn}
        </div>
      </div>

      {compactBar}

      {openIndex !== null && (
        <ProductLightbox
          images={images}
          alt={alt}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </>
  );
}
