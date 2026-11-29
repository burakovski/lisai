import { HomeAbout } from "@/components/home/about";
import { HomeFaq } from "@/components/home/faq";
import { HomeFinalCta } from "@/components/home/final-cta";
import { HomeFuture } from "@/components/home/future";
import { HomeHero } from "@/components/home/hero";
import { HomeHow } from "@/components/home/how";
import { HomeOracle } from "@/components/home/oracle";
import { HomePhilosophy } from "@/components/home/philosophy";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomePhilosophy />
      <HomeAbout />
      <HomeOracle />
      <HomeHow />
      <HomeFuture />
      <HomeFaq />
      <HomeFinalCta />
    </>
  );
}
