"use client";

import { useState } from "react";
import Image from "next/image";
import type { SiteConfig } from "@/lib/cms/types";

interface VisionSectionProps {
  vision: SiteConfig["homepage"]["vision"];
}

const VISION_PILLARS = [
  {
    num: "01",
    label: "Our Himalayan Origin",
    description:
      "Every crystal is drawn directly from ancient marine deposits in Khewra, preserving its natural mineral composition.",
    image: "/images/khewra-mine-001.jpg",
    alt: "Inside the Khewra Himalayan salt mine chambers",
  },
  {
    num: "02",
    label: "Our Product Range",
    description:
      "From raw and fine culinary grades to hand-carved salt lamps, cooking slabs, bath chunks, and animal licks.",
    image: "/images/export-lamps-group.jpg",
    alt: "Hand-carved Himalayan salt lamps, bowls, and candle holders",
  },
  {
    num: "03",
    label: "Our Commitment to Quality",
    description:
      "Processed at our facility into consistent crystal sizes and finishes to meet food, spa, and retail standards.",
    image: "/images/himalayan-rock-salt-dark-pink-raw.jpg",
    alt: "Close-up of raw dark pink Himalayan rock salt crystals",
  },
  {
    num: "04",
    label: "Building Lasting Partnerships",
    description:
      "Supporting wholesale buyers and private-label brands with dependable packaging and long-term supply.",
    image: "/images/export-animal-lick-2.jpg",
    alt: "Individually wrapped Himalayan salt blocks packed in an export carton",
  },
];

export function VisionSection({ vision }: VisionSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % VISION_PILLARS.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + VISION_PILLARS.length) % VISION_PILLARS.length);
    }
  };

  return (
    <section className="border-t border-neutral-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Right Column on Desktop (Content) */}
          <div className="lg:order-2 lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.18em] text-[#EF5B3F] uppercase">
              {vision.eyebrow || "OUR VISION"}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
              Himalayan roots. Worldwide trust.
            </h2>

            <div
              role="tablist"
              aria-label="Our Vision"
              className="mt-7 space-y-2.5"
            >
              {VISION_PILLARS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.num}
                    type="button"
                    role="tab"
                    id={`vision-tab-${item.num}`}
                    aria-selected={isSelected}
                    aria-controls={`vision-panel-${item.num}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`flex w-full items-start gap-3.5 border px-4 py-3.5 text-left transition-all duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF5B3F] ${
                      isSelected
                        ? "border-[#EF5B3F] bg-[#FFF8F6] text-[#2B2B2B]"
                        : "border-transparent bg-transparent text-[#777777] hover:bg-neutral-50 hover:text-[#2B2B2B]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-250 ${
                        isSelected
                          ? "bg-[#EF5B3F] text-white"
                          : "bg-neutral-100 text-[#777777]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-base sm:text-[17px] ${
                          isSelected ? "font-semibold text-[#2B2B2B]" : "font-medium"
                        }`}
                      >
                        {item.label}
                      </span>
                      {isSelected && (
                        <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left Panel on Desktop (Image Only) */}
          <div className="lg:order-1 lg:col-span-6">
            <div
              role="tabpanel"
              id={`vision-panel-${VISION_PILLARS[activeIndex].num}`}
              aria-labelledby={`vision-tab-${VISION_PILLARS[activeIndex].num}`}
              className="relative aspect-[4/3] w-full overflow-hidden border border-neutral-200 bg-[#141414]"
            >
              {VISION_PILLARS.map((item, idx) => (
                <Image
                  key={item.num}
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover transition-opacity duration-350 ${
                    idx === activeIndex
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
