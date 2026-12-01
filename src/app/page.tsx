import { HomeAbout } from "@/components/home/about";
import { HomeFaq } from "@/components/home/faq";
import { HomeFuture } from "@/components/home/future";
import { HomeHero } from "@/components/home/hero";
import { HomeHow } from "@/components/home/how";
import { HomeOracle } from "@/components/home/oracle";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HomeOracle />
      <HomeHow />
      <HomeFuture />
      <HomeFaq />
    </>
  );
}
