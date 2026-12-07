import { HeroCarousel } from "./HeroCarousel";
import type { HeroSlide } from "@/lib/cms/types";

interface HeroProps {
  slides: HeroSlide[];
}

export function Hero({ slides }: HeroProps) {
  return <HeroCarousel slides={slides} />;
}
