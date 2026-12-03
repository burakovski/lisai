"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { loveAccent } from "@/lib/love-accent";

const CYCLE_MS = 300;
/** Auto-cycle on mobile/tablet when ≥5% of the photo is in view */
const VIEW_THRESHOLD = 0.05;
const TOUCH_MQ = "(max-width: 1023px)";

/** First = default idle photo */
const MISSION_PHOTOS = [
  "/images/mission/joakim-nadell-K67sBVqLLuw-unsplash.avif",
  "/images/mission/alessio-soggetti-9eCDeoD9xLE-unsplash.avif",
  "/images/mission/annie-spratt-4SWtLNxXmK0-unsplash.avif",
  "/images/mission/chloe-OVQ2KD9fk1s-unsplash.avif",
  "/images/mission/resource-database-DKCUXs7HxOk-unsplash.avif",
  "/images/mission/vasi-yQ6rHNE7GY0-unsplash.avif",
] as const;

type MissionHoverProps = {
  missionTitle: string;
  mission: readonly string[];
};

export function MissionHover({ missionTitle, mission }: MissionHoverProps) {
  const [index, setIndex] = useState(0);
  /** Defer loading cycle frames until first hover / in-view cycle */
  const [armed, setArmed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobilePhotoRef = useRef<HTMLDivElement>(null);
  const desktopPhotoRef = useRef<HTMLDivElement>(null);

  const stop = useCallback(() => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setIndex(0);
      leaveTimerRef.current = null;
    }, 40);
  }, []);

  const start = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setArmed(true);
    if (timerRef.current) return;
    setIndex(0);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % MISSION_PHOTOS.length);
    }, CYCLE_MS);
  }, []);

  useEffect(
    () => () => {
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    },
    [],
  );

  useEffect(() => {
    const mq = window.matchMedia(TOUCH_MQ);
    const targets = [mobilePhotoRef.current, desktopPhotoRef.current].filter(
      (el): el is HTMLDivElement => Boolean(el),
    );
    if (targets.length === 0) return;

    const sync = (entry: IntersectionObserverEntry) => {
      if (!mq.matches) return;
      if (entry.isIntersecting) start();
      else stop();
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) sync(entry);
      },
      { threshold: VIEW_THRESHOLD },
    );
    targets.forEach((el) => io.observe(el));

    const onMq = () => {
      if (!mq.matches) stop();
    };
    mq.addEventListener("change", onMq);

    return () => {
      io.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, [start, stop]);

  return (
    <div className="relative">
      <div className="mb-10 md:absolute md:right-0 md:top-0 md:z-[2] md:mb-0">
        <SectionEyebrow>{missionTitle}</SectionEyebrow>
      </div>

      <h3
        className="type-display relative z-[2] grid w-full max-w-none grid-cols-[1fr_auto_1fr] items-baseline gap-y-[0.02em] text-[clamp(2.75rem,12vw,7.5rem)] text-[color:var(--ink)] md:max-w-[18ch] md:grid-cols-1 md:pt-10 md:text-[clamp(2.75rem,9vw,7.5rem)]"
        onPointerEnter={start}
        onPointerLeave={stop}
      >
        <span className="col-span-3 justify-self-start md:col-span-1">
          сделать
        </span>
        <span className="col-span-3 mt-[-0.06em] justify-self-center md:col-span-1 md:justify-self-start md:pl-[12%]">
          выбор
        </span>
        <span className="col-span-3 mt-[-0.06em] justify-self-end uppercase italic font-semibold tracking-[-0.02em] text-[color:var(--accent)] md:col-span-1 md:justify-self-start md:pl-[26%]">
          в любовь
        </span>
      </h3>

      {/* Mobile: photo directly under title, same width as about image */}
      <div
        ref={mobilePhotoRef}
        className="relative z-0 mt-8 aspect-[3/4] w-full max-w-[440px] overflow-hidden bg-[color:var(--ink)] md:hidden"
        onPointerEnter={start}
        onPointerLeave={stop}
      >
        {MISSION_PHOTOS.map((photo, i) => {
          if (!armed && i !== 0) return null;
          return (
            <Image
              key={photo}
              src={photo}
              alt=""
              fill
              className={[
                "object-cover object-center grayscale transition-opacity duration-150",
                index === i ? "opacity-100" : "opacity-0",
              ].join(" ")}
              sizes="(max-width: 767px) 440px, 340px"
              loading={i === 0 ? "eager" : "lazy"}
            />
          );
        })}
      </div>

      <div className="mt-10 grid items-start gap-10 md:mt-0 md:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] md:gap-10 lg:gap-14">
        <div className="relative z-0 hidden md:block md:-mt-[2.25rem] lg:-mt-[2.75rem]">
          <div
            ref={desktopPhotoRef}
            className="relative aspect-[3/4] w-full max-w-[340px] overflow-hidden bg-[color:var(--ink)]"
            onPointerEnter={start}
            onPointerLeave={stop}
          >
            {MISSION_PHOTOS.map((photo, i) => {
              if (!armed && i !== 0) return null;
              return (
                <Image
                  key={photo}
                  src={photo}
                  alt=""
                  fill
                  className={[
                    "object-cover object-center grayscale transition-opacity duration-150",
                    index === i ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                  sizes="340px"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              );
            })}
          </div>
        </div>

        <div className="relative z-[1] max-w-md self-end md:ml-auto md:max-w-[28rem]">
          {mission.map((p) => (
            <p
              key={p}
              className="type-body-caps mb-5 text-[color:var(--ink-soft)] last:mb-0"
              style={{ textIndent: "2.7em" }}
            >
              {loveAccent(p)}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
