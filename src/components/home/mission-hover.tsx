"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { loveAccent } from "@/lib/love-accent";

const CYCLE_MS = 300;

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
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIndex(0);
  }, []);

  const start = useCallback(() => {
    setIndex(0);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % MISSION_PHOTOS.length);
    }, CYCLE_MS);
  }, []);

  useEffect(() => () => stop(), [stop]);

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
          Выбрать
        </span>
        <span className="col-span-3 mt-[-0.06em] justify-self-center md:col-span-1 md:justify-self-start md:pl-[12%]">
          {loveAccent("любовь")}
        </span>
        <span className="col-span-3 mt-[-0.06em] justify-self-end md:col-span-1 md:justify-self-start md:pl-[26%]">
          снова
        </span>
      </h3>

      <div className="mt-10 grid items-start gap-10 md:mt-0 md:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] md:gap-10 lg:gap-14">
        <div className="relative z-0 md:-mt-[2.25rem] lg:-mt-[2.75rem]">
          <div className="relative aspect-[3/4] w-full max-w-[300px] overflow-hidden bg-[color:var(--ink)] md:max-w-[340px]">
            {MISSION_PHOTOS.map((photo, i) => (
              <Image
                key={photo}
                src={photo}
                alt=""
                fill
                unoptimized
                className={[
                  "object-cover object-center grayscale transition-opacity duration-150",
                  index === i ? "opacity-100" : "opacity-0",
                ].join(" ")}
                sizes="(max-width: 768px) 70vw, 340px"
                priority={i === 0}
              />
            ))}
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
