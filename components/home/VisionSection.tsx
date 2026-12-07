import { Button } from "@/components/ui/Button";
import type { SiteConfig } from "@/lib/cms/types";

interface VisionSectionProps {
  vision: SiteConfig["homepage"]["vision"];
}

export function VisionSection({ vision }: VisionSectionProps) {
  return (
    <section
      className="relative overflow-hidden bg-black bg-cover bg-center bg-fixed py-20 sm:py-24"
      style={{
        backgroundImage: `url("${vision.backgroundImage}")`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-black/60"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-2 inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#EF5B3F] uppercase">
          <span className="h-px w-8 bg-[#EF5B3F]/80" aria-hidden="true" />
          <span>{vision.eyebrow}</span>
          <span className="h-px w-8 bg-[#EF5B3F]/80" aria-hidden="true" />
        </div>

        <h2 className="font-serif text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          {vision.heading}
        </h2>

        <div className="mt-7 flex justify-center">
          <Button href={vision.ctaHref} variant="primary" size="lg">
            {vision.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
