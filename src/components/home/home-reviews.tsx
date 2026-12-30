import { Marquee } from "@/components/ui/marquee";
import { ReviewVideoCard } from "@/components/home/review-video-card";
import { homeContent } from "@/data/home";
import { reviewMarqueeClips } from "@/data/reviews";

export function HomeReviews() {
  const { reviews } = homeContent;

  return (
    <section id="reviews" className="scroll-mt-24 border-t border-[color:var(--line)] bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1680px] px-5 md:px-10 lg:px-14">
        <h2 className="type-title type-title-section text-[color:var(--ink)]">
          {reviews.title}
        </h2>

        <Marquee
          repeat={2}
          draggable
          pauseOnHover
          durationSec={180}
          className="mt-10 md:mt-12 [--gap:0.75rem]"
        >
          {reviewMarqueeClips.map((clip) => (
            <ReviewVideoCard
              key={clip.id}
              video={clip.video}
              poster={clip.poster}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
}