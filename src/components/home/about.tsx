import Image from "next/image";
import { ExpandImage } from "@/components/expand-image";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { homeContent } from "@/data/home";

function accentLove(text: string) {
  if (!text.includes("ЛЮБОВЬ")) return text;
  const [before, after] = text.split("ЛЮБОВЬ");
  return (
    <>
      {before}
      <span className="font-semibold normal-case tracking-[-0.02em]">
        ЛЮБОВЬ
      </span>
      {after}
    </>
  );
}

export function HomeAbout() {
  const { about, philosophy } = homeContent;

  return (
    <section id={about.id} className="relative scroll-mt-24 bg-white">
      {/* Сетка как Human Interest: label | text | image */}
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32 lg:px-14">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:gap-14 xl:gap-20">
          {/* Label + text: line height = height of this content block */}
          <div className="grid min-w-0 grid-cols-1 md:grid-cols-[48px_minmax(0,1fr)] md:gap-6 lg:gap-8">
            <div className="hidden md:flex md:self-stretch md:items-end md:border-r md:border-[color:var(--ink)] md:pr-3">
              <p
                className="type-eyebrow whitespace-nowrap text-[color:var(--ink)]"
                style={{
                  writingMode: "vertical-rl",
                  transform: "rotate(180deg)",
                }}
              >
                {about.verticalLabel}
              </p>
            </div>

            <div className="min-w-0 max-w-[42rem] md:pt-2">
              <p className="type-eyebrow mb-4 text-[color:var(--ink)] md:hidden">
                {about.verticalLabel}
              </p>
              <h2 className="type-title text-[clamp(3rem,6vw,5rem)] text-[color:var(--ink)]">
                {about.title}
              </h2>

              <div className="mt-10 md:mt-12">
                {about.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="type-lead mb-4 text-[clamp(1.05rem,1.4vw,1.35rem)] text-[color:var(--ink-soft)] last:mb-0 md:mb-5"
                    style={{ textIndent: "1.5em" }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="relative min-w-0 self-start">
            <div className="md:sticky md:top-28">
              <ExpandImage
                src="/images/margarita-v2.webp"
                alt="Маргарита Лисай"
                className="w-full max-w-[440px] md:ml-auto"
                sizes="(max-width: 768px) 100vw, 34vw"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-[100svh] items-center bg-white">
        <div className="mx-auto w-full max-w-[1680px] px-5 py-24 md:px-10 lg:px-14">
          <div className="flex flex-col gap-6 md:gap-8">
            {philosophy.paragraphs.map((p) => (
              <p
                key={p}
                className="type-lead max-w-none text-center text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.15] text-[color:var(--ink)]"
              >
                {p}{" "}
                <span className="font-semibold tracking-[-0.02em]">
                  {philosophy.accent}
                </span>
                .
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Human Interest «Our Mission»: text from left, photo lower so no overlap */}
      <div className="border-t border-[color:var(--line)] bg-white">
        <div className="mx-auto max-w-[1680px] px-5 py-20 md:px-10 md:py-28 lg:px-14 lg:py-32">
          <div className="relative">
            <div className="mb-10 md:absolute md:right-0 md:top-0 md:z-[2] md:mb-0 md:w-[min(100%,42%)]">
              <SectionEyebrow>{about.missionTitle}</SectionEyebrow>
            </div>

            <h3 className="type-display relative z-[2] grid w-full max-w-none grid-cols-[1fr_auto_1fr] items-baseline gap-y-[0.02em] text-[clamp(2.75rem,12vw,7.5rem)] text-[color:var(--ink)] md:max-w-[18ch] md:grid-cols-1 md:pt-10 md:text-[clamp(2.75rem,9vw,7.5rem)]">
              <span className="col-span-3 justify-self-start md:col-span-1">
                Выбрать
              </span>
              <span className="col-span-3 mt-[-0.06em] justify-self-center md:col-span-1 md:justify-self-start md:pl-[12%]">
                любовь
              </span>
              <span className="col-span-3 mt-[-0.06em] justify-self-end md:col-span-1 md:justify-self-start md:pl-[26%]">
                снова
              </span>
            </h3>

            <div className="mt-10 grid items-start gap-10 md:mt-0 md:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] md:gap-10 lg:gap-14">
              <div className="relative z-0 md:-mt-[2.25rem] lg:-mt-[2.75rem]">
                <div className="relative aspect-[3/4] w-full max-w-[300px] overflow-hidden bg-[color:var(--ink)] md:max-w-[340px]">
                  <Image
                    src="/images/margarita-v2.webp"
                    alt=""
                    fill
                    className="object-cover object-[48%_20%] grayscale"
                    sizes="(max-width: 768px) 70vw, 340px"
                    style={{ imageOrientation: "none" }}
                  />
                </div>
              </div>

              <div className="relative z-[1] max-w-md self-end md:ml-auto md:max-w-[28rem]">
                {about.mission.map((p) => (
                  <p
                    key={p}
                    className="type-body-caps mb-5 text-[color:var(--ink-soft)] last:mb-0"
                    style={{ textIndent: "1.5em" }}
                  >
                    {accentLove(p)}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
