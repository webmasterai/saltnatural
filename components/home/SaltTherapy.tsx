import Image from "next/image";
import { Button } from "@/components/ui/Button";
import type { SiteConfig } from "@/lib/cms/types";

interface SaltTherapyProps {
  saltTherapy: SiteConfig["homepage"]["saltTherapy"];
}

export function SaltTherapy({ saltTherapy }: SaltTherapyProps) {
  return (
    <section className="bg-white pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-neutral-200 shadow-md">
            <Image
              src={saltTherapy.image}
              alt={saltTherapy.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mb-2 inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#B5653A] uppercase">
            <span>{saltTherapy.eyebrow}</span>
            <span className="h-px w-10 bg-[#B5653A]/60" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
            {saltTherapy.heading}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#777777]">
            {saltTherapy.description}
          </p>

          <div className="mt-8">
            <Button href={saltTherapy.ctaHref} variant="primary" size="md">
              {saltTherapy.ctaLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
