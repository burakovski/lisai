"use client";

import {
  type ComponentPropsWithoutRef,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  /** Pointer / touch drag to scrub horizontally */
  draggable?: boolean;
  /** Autoplay duration in seconds when `draggable` (default 40) */
  durationSec?: number;
  /** Pause auto-scroll (e.g. touch video playback) */
  paused?: boolean;
  children: React.ReactNode;
  repeat?: number;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  draggable = false,
  durationSec = 40,
  paused = false,
  children,
  repeat = 2,
  ...props
}: MarqueeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const isHoveredRef = useRef(false);
  const dragStartRef = useRef({ x: 0, offset: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [loopWidth, setLoopWidth] = useState(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (!draggable || !stripRef.current) return;
    const el = stripRef.current;
    const measure = () => setLoopWidth(el.offsetWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [draggable, repeat, children]);

  useEffect(() => {
    if (!draggable || loopWidth <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pxPerMs = loopWidth / (durationSec * 1000);
    const dir = reverse ? 1 : -1;
    let last = performance.now();
    let id = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 48);
      last = now;
      const paused =
        pausedRef.current ||
        isDraggingRef.current ||
        (pauseOnHover && isHoveredRef.current);
      if (!paused) {
        offsetRef.current += dir * pxPerMs * dt;
        if (reverse) {
          while (offsetRef.current >= 0) offsetRef.current -= loopWidth;
        } else {
          while (offsetRef.current <= -loopWidth) offsetRef.current += loopWidth;
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px,0,0)`;
        }
      }
      id = requestAnimationFrame(tick);
    };

    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [draggable, loopWidth, durationSec, reverse, pauseOnHover]);

  const normalizeOffset = () => {
    if (loopWidth <= 0) return;
    let o = offsetRef.current % loopWidth;
    if (o > 0) o -= loopWidth;
    offsetRef.current = o;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${offsetRef.current}px,0,0)`;
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    didDragRef.current = false;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, offset: offsetRef.current };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable || !isDraggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (Math.abs(dx) > 6) didDragRef.current = true;
    offsetRef.current = dragStartRef.current.offset + dx;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${offsetRef.current}px,0,0)`;
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable || !isDraggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDraggingRef.current = false;
    setIsDragging(false);
    normalizeOffset();
    if (didDragRef.current && viewportRef.current) {
      const el = viewportRef.current;
      const swallow = (ev: Event) => {
        ev.preventDefault();
        ev.stopPropagation();
        el.removeEventListener("click", swallow, true);
      };
      el.addEventListener("click", swallow, true);
    }
  };

  if (!draggable) {
    return (
      <div
        {...props}
        className={cn(
          "group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem] flex-row",
          className,
        )}
      >
        {Array.from({ length: repeat }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "flex shrink-0 justify-around gap-(--gap) animate-marquee flex-row",
              {
                "group-hover:[animation-play-state:paused]": pauseOnHover,
                "[animation-direction:reverse]": reverse,
              },
            )}
          >
            {children}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      {...props}
      ref={viewportRef}
      className={cn(
        "group flex overflow-hidden p-2 [--gap:1rem] select-none",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
      style={{ touchAction: isDragging ? "none" : "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={pauseOnHover ? () => { isHoveredRef.current = false; } : undefined}
      onPointerEnter={pauseOnHover ? () => { isHoveredRef.current = true; } : undefined}
      onMouseEnter={pauseOnHover ? () => { isHoveredRef.current = true; } : undefined}
      onMouseLeave={pauseOnHover ? () => { isHoveredRef.current = false; } : undefined}
    >
      <div
        ref={trackRef}
        className="flex w-max gap-(--gap) will-change-transform"
      >
        {Array.from({ length: repeat }).map((_, i) => (
          <div
            key={i}
            ref={i === 0 ? stripRef : undefined}
            className="flex shrink-0 justify-around gap-(--gap) flex-row"
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}