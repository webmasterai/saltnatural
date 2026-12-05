import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ABOUT_HIGHLIGHTS } from "@/lib/data";

export function AboutSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="mb-2 inline-flex items-center gap-3 text-xs font-bold tracking-[0.14em] text-[#B5653A] uppercase">
            <span>About Natural Salt</span>
            <span className="h-px w-10 bg-[#B5653A]/60" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
            From the Heart of Khewra Mines
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#777777]">
            We are a leading exporter of premium Himalayan salt, sourced from the
            world-famous Khewra Salt Mines in Pakistan. Our commitment is to
            deliver pure, natural, and high-quality salt to clients around the
            globe.
          </p>

          <ul className="mt-6 space-y-3">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#EF5B3F]"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-[#2B2B2B]">
                    {item.title}:{" "}
                  </span>
                  <span className="text-sm text-[#777777]">
                    {item.description}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button href="/about" variant="primary" size="md">
              Learn More
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden border border-neutral-200 shadow-md lg:h-[460px] lg:aspect-auto">
            <Image
              src="/images/khewra-salt-mine.jpg"
              alt="Illuminated salt crystal tunnel inside the Khewra Salt Mines"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
