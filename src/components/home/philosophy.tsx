import { DepthFlythrough } from "@/components/depth-flythrough";
import { homeContent } from "@/data/home";

export function HomePhilosophy() {
  const { philosophy } = homeContent;

  return <DepthFlythrough words={philosophy.words} />;
}
