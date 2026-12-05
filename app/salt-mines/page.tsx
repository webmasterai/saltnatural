import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Layers, PackageCheck, ShieldCheck } from "lucide-react";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "Salt Mines",
  description:
    "Explore the history, geology, 1872 scientific pillar-and-stall mining method, and 220 million tonnes of reserves at Pakistan's Khewra Salt Mines.",
};

const TIMELINE_ERAS = [
  {
    era: "326 B.C.",
    title: "Discovery Near River Jhelum",
    description:
      "Horses of Alexander the Great's army were found licking exposed salt outcrops 35–40 km from Khewra prior to the battle with Raja Porus.",
  },
  {
    era: "Pre-1872",
    title: "Janjua Rajas & Outcrop Heritage",
    description:
      "Operated by the Janjua Rajas before British administration, Khewra Gorge is known as a 'Museum of Geology' exposing Pre-Cambrian to recent strata.",
  },
  {
    era: "1872 — Present",
    title: "Dr. H. Warth's Scientific Tunnel",
    description:
      "UK mining engineer Dr. H. Warth engineered the ground-level main tunnel and room-and-pillar system still in operation across 17 levels today.",
  },
];

const GEOLOGY_METRICS = [
  { value: "300 km", label: "Salt Range Length (186 miles × 8–30 km wide)" },
  { value: "4,990 ft", label: "Highest Peak at Sakesar (2,200 ft avg)" },
  { value: "370,000 t", label: "Annual Rock Salt Production" },
  { value: "Kohat Belt", label: "Secondary Range (Jatta Ismail Khel to Karak)" },
];

const PROCESS_STEPS = [
  {
    index: "01",
    icon: Layers,
    title: "Mine-Direct Seam Selection",
    description:
      "Raw halite boulders are selected directly from distinct pink, white, and black mineral seams across Khewra's working levels.",
  },
  {
    index: "02",
    icon: ShieldCheck,
    title: "Crushing, Sieving & QC",
    description:
      "Controlled crushing, precision mesh grading (2–5 mm & 20–50 mesh), magnetic separation, and in-house QC categorization.",
  },
  {
    index: "03",
    icon: PackageCheck,
    title: "Export-Grade Packaging",
    description:
      "Packed in our dedicated unit into 25 kg bags, 1 MT jumbo totes, retail pouches, or foam-protected lamp cartons.",
  },
];

export default function SaltMinesPage() {
  return (
    <div className="bg-white">
      {/* 1. Simple Clean Hero Banner */}
      <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/crousel2.jfif"
            alt="Illuminated underground tunnel inside the Khewra Salt Mines"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-medium text-neutral-300"
          >
            <Link href="/" className="transition-colors hover:text-[#EF5B3F]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
            <span className="font-semibold text-white">Salt Mines</span>
          </nav>

          <p className="text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase">
            Khewra Salt Mines &bull; Pakistan
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Khewra Salt Mines
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
            The world&apos;s second-largest rock salt reserve—delivering pure
            Himalayan halite backed by over two millennia of natural heritage.
          </p>
        </div>
      </section>

      {/* 2. Historical Timeline + Large Mine Visual */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                Historical Background
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
                Over Two Millennia of Mineral Heritage
              </h2>

              <div className="mt-8 space-y-6 border-l-2 border-neutral-200 pl-6">
                {TIMELINE_ERAS.map((item) => (
                  <div key={item.era} className="relative">
                    <span
                      className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 bg-[#EF5B3F]"
                      aria-hidden="true"
                    />
                    <p className="text-xs font-bold tracking-wider text-[#EF5B3F] uppercase">
                      {item.era}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#2B2B2B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#777777]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-neutral-200 shadow-md">
                <Image
                  src="/images/khewra-salt-mine.jpg"
                  alt="Illuminated salt chambers inside the Khewra Salt Mines"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 text-white">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#EF5B3F] uppercase">
                    Khewra Gorge
                  </p>
                  <p className="mt-1 font-serif text-lg font-bold">
                    Known Worldwide as a &ldquo;Museum of Geology&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Architectural 50/50 Conservation & Geology Grid */}
      <section className="border-y border-neutral-200 bg-[#EDEDED] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-neutral-200 shadow-sm">
              <Image
                src="/images/To be the world's most trusted supplier of Himalayan Salt..jpg"
                alt="Himalayan rock salt extraction and loading at Khewra"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* 50/50 Conservation Ratio Bar */}
            <div className="mt-6 border border-neutral-200 bg-white p-5">
              <div className="flex items-center justify-between text-xs font-bold tracking-wider uppercase">
                <span className="text-[#EF5B3F]">50% Extracted Seam</span>
                <span className="text-[#2B2B2B]">50% Structural Salt Pillars</span>
              </div>
              <div className="mt-2.5 flex h-3 w-full overflow-hidden bg-[#EDEDED]">
                <div className="w-1/2 bg-[#EF5B3F]" />
                <div className="w-1/2 bg-[#141414]" />
              </div>
              <p className="mt-2.5 text-xs text-[#777777]">
                Dr. Warth&apos;s 1872 scientific room-and-pillar method preserves
                half of every seam to support the mountain overhead.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
              Geology &amp; Scale
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
              Salt Range Profile &amp; Production
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#777777]">
              Alongside domestic supply to the Imperial Chemical Industries
              (ICI) Soda Ash Plant (established 1938), Ittehad Chemicals Limited
              (Faisalabad), and regional tanneries, selected food-grade salt and
              handcrafted décor are exported globally.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-px border border-neutral-300 bg-neutral-300 sm:grid-cols-2">
              {GEOLOGY_METRICS.map((metric) => (
                <div key={metric.value} className="bg-white p-5">
                  <p className="font-serif text-2xl font-bold text-[#EF5B3F]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug font-medium text-[#777777]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3-Stage Extraction & QC Pipeline */}
      <section id="extraction" className="scroll-mt-20 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
              Quality Control
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
              From Mine Seam to Export Container
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="flex flex-col justify-between bg-white p-8 transition-colors hover:bg-[#EDEDED]/40"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center bg-[#FFF0E9] text-[#EF5B3F]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-serif text-3xl font-bold text-neutral-300">
                        {step.index}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#2B2B2B]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-6 h-0.5 w-10 bg-[#EF5B3F]" aria-hidden="true" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCta />
    </div>
  );
}
