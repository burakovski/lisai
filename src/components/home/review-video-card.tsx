"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

function subscribeHoverPlay(cb: () => void) {
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function canHoverPlay() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

type Props = {
  id: string;
  video: string;
  poster: string;
  className?: string;
  playingId: string | null;
  onPlayingIdChange: (id: string | null) => void;
};

export function ReviewVideoCard({
  id,
  video,
  poster,
  className,
  playingId,
  onPlayingIdChange,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverPlay = useSyncExternalStore(subscribeHoverPlay, canHoverPlay, () => false);
  const active = playingId === id;

  const stopMedia = (el: HTMLVideoElement) => {
    el.pause();
    el.currentTime = 0;
  };

  const startMedia = (el: HTMLVideoElement) => {
    if (el.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) el.load();
    const p = el.play();
    if (p) p.catch(() => {});
  };

  const startPlayback = () => {
    const el = videoRef.current;
    if (el) startMedia(el);
    onPlayingIdChange(id);
  };

  const stopPlayback = () => {
    if (playingId !== id) return;
    const el = videoRef.current;
    if (el) stopMedia(el);
    onPlayingIdChange(null);
  };

  const onToggle = () => {
    if (active) stopPlayback();
    else startPlayback();
  };

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (!active) stopMedia(el);
  }, [active]);

  return (
    <div
      className={cn(
        "relative aspect-[9/16] w-[80cqw] h-auto max-h-[min(87vh,calc(100svh-32px))] shrink-0 overflow-hidden border border-[color:var(--line)] bg-[color:var(--paper-soft)] sm:h-[min(87vh,48rem,calc(100svh-32px))] sm:max-h-none sm:w-auto",
        className,
      )}
      onMouseEnter={hoverPlay ? startPlayback : undefined}
      onMouseLeave={hoverPlay ? stopPlayback : undefined}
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
        sizes="(max-width: 639px) 80vw, 420px"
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