import { HeroCarousel, type HeroSlide } from "./HeroCarousel";

const HERO_SLIDES: HeroSlide[] = [
  {
    number: "01",
    heading: "PURE HIMALAYAN SALT FOR THE WORLD",
    description: "Natural Goodness • Global Quality • Sustainable Future",
    ctaLabel: "Explore Our Products",
    ctaHref: "/products",
    bottomTitle: "Himalayan Origin",
    bottomSubtitle:
      "Pure pink salt crystals sourced from the foothills of the Himalayas.",
    image: "/images/crousel 1.jfif",
    alt: "Pink Himalayan salt crystals in a brass scoop with snow-capped Himalayan mountains",
  },
  {
    number: "02",
    heading: "FROM THE HEART OF KHEWRA MINES",
    description:
      "Discover the natural heritage and purity of Himalayan salt from Pakistan.",
    ctaLabel: "Explore Salt Mines",
    ctaHref: "/salt-mines",
    bottomTitle: "Khewra Salt Mines",
    bottomSubtitle:
      "Ancient marine halite seams hand-selected for consistent purity.",
    image: "/images/crousel2.jfif",
    alt: "Illuminated arched tunnel inside the Khewra Salt Mines in Pakistan",
  },
  {
    number: "03",
    heading: "PREMIUM HIMALAYAN SALT PRODUCTS",
    description:
      "Quality salt solutions for global markets and diverse industries.",
    ctaLabel: "View Our Products",
    ctaHref: "/products",
    bottomTitle: "Culinary & Industrial Grades",
    bottomSubtitle:
      "Fine, coarse, and custom-sieved rock and crystal white salts.",
    image: "/images/crousel3.jfif",
    alt: "Wooden bowls filled with pink Himalayan rock salt and crystal white table salt",
  },
  {
    number: "04",
    heading: "NATURE'S BEAUTY, GLOBAL QUALITY",
    description:
      "Bringing the natural beauty of Himalayan salt to the world.",
    ctaLabel: "Discover Our Products",
    ctaHref: "/products#salt-lamps-decor",
    bottomTitle: "Salt Lamps & Décor",
    bottomSubtitle:
      "Hand-carved amber-glowing salt lamps and architectural wellness pieces.",
    image: "/images/crousel4.jfif",
    alt: "Warm glowing hand-carved Himalayan salt lamp in a modern living room",
  },
];

export function Hero() {
  return <HeroCarousel slides={HERO_SLIDES} />;
}
