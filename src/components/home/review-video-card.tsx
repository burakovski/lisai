"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  video: string;
  poster: string;
  className?: string;
};

export function ReviewVideoCard({ video, poster, className }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  const onEnter = () => {
    setActive(true);
    const el = videoRef.current;
    if (!el) return;
    if (el.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) el.load();
    const p = el.play();
    if (p) p.catch(() => {});
  };

  const onLeave = () => {
    setActive(false);
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  };

  const onToggle = () => {
    if (active) onLeave();
    else onEnter();
  };

  return (
    <div
      className={cn(
        "relative aspect-[9/16] h-[min(87vh,48rem,calc(100svh-32px))] w-auto shrink-0 overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper-soft)]",
        className,
      )}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Видеоотзыв"
    >
      <Image
        src={poster}
        alt=""
        fill
        className={cn(
          "object-cover transition-all duration-500",
          active ? "scale-105 opacity-0 grayscale-0" : "opacity-100 grayscale",
        )}
        sizes="420px"
      />
      <video
        ref={videoRef}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
          active ? "opacity-100" : "opacity-0",
        )}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
      >
        <source src={video} type="video/mp4" />
      </video>
    </div>
  );
}