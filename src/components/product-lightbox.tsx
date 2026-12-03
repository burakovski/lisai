"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export function ProductLightbox({
  images,
  alt,
  index,
  onClose,
  onIndexChange,
}: {
  images: string[];
  alt: string;
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const count = images.length;
  const src = images[index];
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const go = useCallback(
    (delta: number) => {
      if (count < 2) return;
      onIndexChange((index + delta + count) % count);
    },
    [count, index, onIndexChange],
  );

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    let wheelLock = false;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        go(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      go(e.deltaY > 0 || e.deltaX > 0 ? 1 : -1);
      window.setTimeout(() => {
        wheelLock = false;
      }, 280);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
    };
  }, [go, onClose]);

  if (!src || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex touch-pan-y items-center justify-center bg-[color:var(--ink)]/92"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      onTouchStart={(e) => {
        const t = e.changedTouches[0];
        if (!t) return;
        touchStartX.current = t.clientX;
        touchStartY.current = t.clientY;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartX.current;
        const startY = touchStartY.current;
        touchStartX.current = null;
        touchStartY.current = null;
        const t = e.changedTouches[0];
        if (startX == null || startY == null || !t) return;
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
        go(dx < 0 ? 1 : -1);
      }}
    >
      <button
        type="button"
        aria-label="Закрыть"
        className="absolute top-4 right-4 z-[2] grid size-11 place-items-center text-white transition-opacity hover:opacity-70 md:top-6 md:right-6"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 5l14 14M19 5L5 19"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Предыдущее фото"
            className="absolute left-2 z-[2] hidden size-12 place-items-center text-white transition-opacity hover:opacity-70 md:left-4 md:grid md:size-14"
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M15 5L8 12l7 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Следующее фото"
            className="absolute right-2 z-[2] hidden size-12 place-items-center text-white transition-opacity hover:opacity-70 md:right-4 md:grid md:size-14"
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M9 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </button>
        </>
      )}

      <div
        className="relative h-full w-[min(92vw,100%)] max-w-6xl cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          go(1);
        }}
      >
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          priority
          className="object-contain"
          sizes="100vw"
          draggable={false}
        />
      </div>

      {count > 1 && (
        <p className="pointer-events-none absolute right-4 bottom-4 type-nav text-white/70 tabular-nums md:right-6 md:bottom-6">
          {index + 1} / {count}
        </p>
      )}
    </div>,
    document.body,
  );
}
