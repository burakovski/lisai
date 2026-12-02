import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const LOVE_WORD = /ЛЮБОВЬ|ЛЮБВИ|Любовь|Любви|любовь|любви/g;

/**
 * Wraps love-word forms in site accent (#A77479).
 */
export function loveAccent(
  text: string,
  className = "uppercase italic font-semibold tracking-[-0.02em] text-[color:var(--accent)]",
) {
  const nodes: ReactNode[] = [];
  let last = 0;
  const re = new RegExp(LOVE_WORD.source, "g");
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    nodes.push(
      <span key={`${match.index}-${match[0]}`} className={cn(className)}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  if (nodes.length === 0) return text;
  if (nodes.length === 1 && typeof nodes[0] === "string") return nodes[0];
  return <>{nodes}</>;
}
