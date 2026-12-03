import { cn } from "@/lib/utils";

export function GuidanceHeart({
  filled,
  className,
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M12 8.5V7.486M12 7.75C12 4.85 14.35 2.5 17.25 2.5C20.15 2.5 22.5 4.882 22.5 7.782C22.5 9.342 21.813 10.837 20.62 11.844L14.963 16.62C14.0347 17.4038 13.2886 18.3808 12.7769 19.4828C12.2651 20.5847 12 21.785 12 23C12 21.785 11.7349 20.5847 11.2231 19.4828C10.7114 18.3808 9.96531 17.4038 9.037 16.62L3.38 11.844C2.79087 11.3437 2.31758 10.7213 1.99295 10.0199C1.66832 9.3185 1.50012 8.55489 1.5 7.782C1.5 4.882 3.85 2.5 6.75 2.5C9.65 2.5 12 4.85 12 7.75Z"
        stroke="currentColor"
        fill={filled ? "currentColor" : "none"}
        className="transition-[fill] duration-300"
      />
    </svg>
  );
}

export function guidanceHeartClass(filled: boolean) {
  return cn(
    "h-8 w-8 shrink-0 transition-[transform,color] duration-300",
    filled
      ? "scale-110 text-[color:var(--accent)]"
      : "text-[color:var(--ink)]",
  );
}
