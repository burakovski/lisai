"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ProductLightbox } from "@/components/product-lightbox";

const DEFAULT_VISIBLE = 4;

export function ProductScrollGallery({
  images,
  alt,
  omitFirst = false,
  initialVisible = DEFAULT_VISIBLE,
}: {
  images: string[];
  alt: string;
  omitFirst?: boolean;
  initialVisible?: number;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const items = omitFirst ? images.slice(1) : images;

  const revealMore = () => {
    const scrollY = window.scrollY;
    setShowAll(true);
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "auto" });
      requestAnimationFrame(() => {
        const firstNew = gridRef.current?.children[initialVisible] as
          | HTMLElement
          | undefined;
        if (firstNew) {
          firstNew.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  };

  if (!items.length) return null;

  const visibleItems = showAll ? items : items.slice(0, initialVisible);
  const hasMore = items.length > initialVisible && !showAll;

  return (
    <div className="min-w-0">
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4 xl:gap-5"
      >
        {visibleItems.map((src, vi) => {
          const itemIndex = items.indexOf(src);
          const fullIndex = omitFirst ? itemIndex + 1 : itemIndex;
          return (
            <button
              key={`${src}-${vi}`}
              type="button"
              aria-label={`Открыть фото ${fullIndex + 1}`}
              className="relative aspect-[3/4] w-full scroll-mt-28 cursor-zoom-in overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper)] text-left"
              onClick={() => setOpenIndex(fullIndex)}
            >
              <Image
                src={src}
                alt={fullIndex === 0 ? alt : ""}
                fill
                priority={vi < 2}
                className="object-cover"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 35vw"
              />
            </button>
          );
        })}
      </div>

      {hasMore ? (
        <button
          type="button"
          className="ripple-rect type-nav mt-6 flex w-full items-center justify-center border border-[color:var(--line)] bg-white px-6 py-3.5 text-[color:var(--ink)]"
          onClick={revealMore}
        >
          <span className="relative z-[1]">Ещё фотографии</span>
        </button>
      ) : null}

      {openIndex !== null && (
        <ProductLightbox
          images={images}
          alt={alt}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </div>
  );
}