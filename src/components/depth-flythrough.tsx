"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Smoke } from "@/components/smoke";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type DepthFlythroughProps = {
  words?: readonly string[];
  className?: string;
};

/**
 * BreachBunny-style Z-axis typography: pin + scrub.
 * Word starts far (tiny), flies toward camera, passes through viewport, fades.
 */
export function DepthFlythrough({
  words = ["ЛЮБОВЬ"],
  className,
}: DepthFlythroughProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(stage.querySelectorAll<HTMLElement>("[data-fly]"));
    if (!items.length) return;

    if (reduced) {
      items.forEach((el, i) => {
        gsap.set(el, {
          opacity: i === 0 ? 1 : 0,
          scale: 1,
          filter: "none",
          z: 0,
        });
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(items, {
        opacity: 0,
        scale: 0.06,
        filter: "blur(14px)",
        transformOrigin: "50% 50%",
        transformPerspective: 1200,
        force3D: true,
      });

      const n = items.length;
      // Shorter pin → faster scroll through the scene
      const endDistance = `${Math.max(140, n * 80)}%`;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: `+=${endDistance}`,
          pin: true,
          scrub: 0.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      items.forEach((el, i) => {
        // Stagger + hold at readable scale before fly-out
        const at = i * 2.35;
        const approach = 0.7;
        const hold = 0.85;
        tl.fromTo(
          el,
          {
            opacity: 0,
            scale: 0.05,
            z: -1200,
            filter: "blur(16px)",
          },
          {
            opacity: 1,
            scale: 1.05,
            z: 0,
            filter: "blur(0px)",
            duration: approach,
          },
          at,
        ).to(
          el,
          {
            opacity: 0,
            scale: 22,
            z: 900,
            filter: "blur(8px)",
            duration: 0.75,
          },
          at + approach + hold,
        );
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, [words]);

  return (
    <section
      ref={rootRef}
      className={cn(
        "relative h-[100svh] overflow-hidden bg-white",
        className,
      )}
      aria-label="Типографическая сцена"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Smoke intensity="soft" tone="light" className="opacity-40" />
      </div>

      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center"
        style={{
          perspective: "1200px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        {words.map((word) => (
          <p
            key={word}
            data-fly
            className="type-display pointer-events-none absolute inset-x-4 select-none text-center text-[clamp(3.5rem,16vw,12rem)] text-[color:var(--ink)] will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              opacity: 0,
            }}
          >
            {word}
          </p>
        ))}
      </div>
    </section>
  );
}
