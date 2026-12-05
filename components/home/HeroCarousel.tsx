"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface HeroSlide {
  number: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  bottomTitle: string;
  bottomSubtitle: string;
  image: string;
  alt: string;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
}

const AUTOPLAY_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 45;

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalSlides = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (isPaused || isTabHidden || totalSlides <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isTabHidden, totalSlides]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrev();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = touchStartX.current - touchEndX;
    touchStartX.current = null;

    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      if (deltaX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const currentSlide = slides[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Natural Salt Featured Highlights"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[500px] flex-col justify-between overflow-hidden bg-[#141414] text-white focus-visible:outline-3 focus-visible:outline-[#EF5B3F] focus-visible:outline-offset-[-3px] sm:min-h-[620px] lg:min-h-[720px]"
    >
      {/* Background Slides */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.number}
              className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : "eager"}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}

        {/* Warm deep brown gradient scrim for readable white text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/60 via-[#141414]/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/65 via-transparent to-[#141414]/15" />
      </div>

      {/* Main Left-Aligned Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-12 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8">
        <div className="max-w-2xl min-w-0" aria-live="polite">
          <p className="mb-2.5 inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase sm:mb-3 sm:tracking-[0.18em]">
            <span className="h-0.5 w-6 bg-[#EF5B3F]" aria-hidden="true" />
            <span>Natural Salt &bull; Slide {currentSlide.number}</span>
          </p>

          <h1 className="font-serif text-2xl leading-[1.15] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
            {currentSlide.heading}
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-100/95 sm:mt-4 sm:text-lg">
            {currentSlide.description}
          </p>

          <div className="mt-6 sm:mt-8">
            <Link
              href={currentSlide.ctaHref}
              className="inline-flex items-center gap-2.5 bg-[#EF5B3F] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors duration-200 hover:bg-[#B5653A] focus-visible:outline-3 focus-visible:outline-white focus-visible:outline-offset-2 sm:px-7 sm:py-3.5 sm:text-base"
            >
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Slide Info & Navigation Controls */}
      <div className="relative z-10 border-t border-white/15 bg-[#141414]/45 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          {/* Bottom-Left Slide Number & Title */}
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <span className="shrink-0 font-serif text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {currentSlide.number}.
            </span>
            <div className="min-w-0 border-l border-white/25 pl-3 sm:pl-4">
              <p className="truncate text-sm font-bold text-white sm:text-base">
                {currentSlide.bottomTitle}
              </p>
              <p className="mt-0.5 line-clamp-2 text-xs text-neutral-200/90 sm:text-sm">
                {currentSlide.bottomSubtitle}
              </p>
            </div>
          </div>

          {/* Bottom-Right Pagination Dots & Prev/Next Buttons */}
          <div
            className="flex items-center justify-between gap-6 sm:justify-end"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose a slide"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${slide.number}: ${slide.bottomTitle}`}
                    onClick={() => goToSlide(index)}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? "w-7 bg-[#EF5B3F]"
                        : "w-2.5 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-white/10 text-white transition-colors hover:border-white hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#141414] shadow-xs transition-colors hover:bg-[#EF5B3F] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
