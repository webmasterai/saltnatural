"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

interface ProductImageGalleryProps {
  title: string;
  mainImage: string;
  mainAlt: string;
  gallery?: string[];
  children: React.ReactNode;
}

export function ProductImageGallery({
  title,
  mainImage,
  mainAlt,
  gallery,
  children,
}: ProductImageGalleryProps) {
  const images = useMemo(() => {
    const list: { src: string; alt: string }[] = [{ src: mainImage, alt: mainAlt }];
    if (gallery && gallery.length > 0) {
      gallery.forEach((src, idx) => {
        if (src && !list.some((item) => item.src === src)) {
          list.push({ src, alt: `${title} view ${idx + 1}` });
        }
      });
    }
    return list;
  }, [mainImage, mainAlt, gallery, title]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null;
  const hasMultiple = images.length > 1;

  const openViewer = (index: number, triggerEl: HTMLButtonElement) => {
    triggerRef.current = triggerEl;
    setActiveIndex(index);
  };

  const closeViewer = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [hasMultiple, images.length]);

  const showNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
  }, [hasMultiple, images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeViewer();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeViewer, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const currentImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-start lg:px-8">
        {/* Main Product Image */}
        <button
          type="button"
          onClick={(e) => openViewer(0, e.currentTarget)}
          aria-label={`View full image of ${title}`}
          className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-neutral-200 bg-[#141414] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF5B3F]"
        >
          <Image
            src={mainImage}
            alt={mainAlt}
            fill
            className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-colors group-hover:bg-[#EF5B3F]">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Image</span>
          </span>
        </button>

        {/* Right-hand Product Description Column */}
        {children}
      </div>

      {/* Gallery Grid (if product has additional gallery images) */}
      {gallery && gallery.length > 0 && (
        <div className="mx-auto mt-14 max-w-7xl border-t border-neutral-200 px-4 pt-10 sm:px-6 lg:px-8">
          <h3 className="mb-5 font-serif text-xl font-bold text-[#2B2B2B]">
            Product Gallery
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {gallery.map((imgSrc, idx) => {
              const imageIdx = images.findIndex((item) => item.src === imgSrc);
              const targetIdx = imageIdx >= 0 ? imageIdx : 0;
              return (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={(e) => openViewer(targetIdx, e.currentTarget)}
                  aria-label={`View ${title} gallery image ${idx + 1}`}
                  className="group relative aspect-square w-full cursor-zoom-in overflow-hidden border border-neutral-200 bg-[#141414] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EF5B3F]"
                >
                  <Image
                    src={imgSrc}
                    alt={`${title} view ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  <span className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition-colors group-hover:bg-[#EF5B3F]">
                    <ZoomIn className="h-3 w-3" aria-hidden="true" />
                    <span>View Image</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {isOpen && currentImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
          onClick={closeViewer}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8"
        >
          {/* Top Bar: Counter & Close */}
          <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between">
            <span className="bg-black/60 px-3 py-1.5 text-xs font-semibold tracking-wider text-white">
              {activeIndex + 1} / {images.length}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeViewer}
              aria-label="Close image viewer"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-black/70 text-white transition-colors hover:border-[#EF5B3F] hover:bg-[#EF5B3F] focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Previous Button */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-white transition-colors hover:border-[#EF5B3F] hover:bg-[#EF5B3F] focus-visible:outline-2 focus-visible:outline-white sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
          )}

          {/* Full Image (no cropping) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82vh] max-w-[90vw] items-center justify-center"
          >
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-h-[82vh] max-w-[90vw] object-contain select-none"
            />
          </div>

          {/* Next Button */}
          {hasMultiple && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-white transition-colors hover:border-[#EF5B3F] hover:bg-[#EF5B3F] focus-visible:outline-2 focus-visible:outline-white sm:right-6"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
