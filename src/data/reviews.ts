export type ReviewClip = {
  id: string;
  video: string;
  poster: string;
};

const BASE: ReviewClip[] = [
  {
    id: "1",
    video: "/reviews/review-1.mp4",
    poster: "/reviews/review-1-poster.png",
  },
  {
    id: "2",
    video: "/reviews/review-2.mp4",
    poster: "/reviews/review-2-poster.png",
  },
  {
    id: "3",
    video: "/reviews/review-3.mp4",
    poster: "/reviews/review-3-poster.png",
  },
  {
    id: "4",
    video: "/reviews/review-4.mp4",
    poster: "/reviews/review-4-poster.png",
  },
];

/** 8 cards: four originals + four copies in a shuffled order for the marquee. */
export const reviewMarqueeClips: ReviewClip[] = [
  BASE[0],
  BASE[2],
  { ...BASE[1], id: "2b" },
  BASE[3],
  { ...BASE[0], id: "1b" },
  BASE[1],
  { ...BASE[3], id: "4b" },
  { ...BASE[2], id: "3b" },
];