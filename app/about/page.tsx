import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactCta } from "@/components/home/ContactCta";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Natural Salt Company is a manufacturer and worldwide exporter of Himalayan salt, crafted salt lamps, granulated salt, bath salt, and industrial rock salt from Pakistan.",
};

const KEY_FIGURES = [
  {
    value: "1,400+",
    unit: "Tons / Day",
    label: "700 km Coastal Sea Salt Belt",
  },
  {
    value: "200",
    unit: "Tons / Day",
    label: "Tharparkar & Rahim Yar Khan Lakes",
  },
  {
    value: "100%",
    unit: "In-House",
    label: "Dedicated Packing & QC Unit",
  },
];

const LAMP_VARIETIES = [
  {
    name: "Natural & Crafted Lamps",
    detail: "Diamond, Flower, Mushroom, Tear-Drop, Football & Globe shapes",
  },
  {
    name: "Crystal & Colour Grades",
    detail: "Pink, Grey & Black Crystal Lamps in Bean and Egg sizes",
  },
  {
    name: "Salt Lumps & Crystals",
    detail: "Raw natural boulders and hand-shaped mineral lumps",
  },
  {
    name: "Artisan Salt Animals",
    detail: "Hand-carved Dog, Elephant, Lion & custom handicrafts",
  },
  {
    name: "Granulated & Bath Salt",
    detail: "Sieved culinary, spa, and industrial mineral grades",
  },
  {
    name: "Export Packaging & QC",
    detail: "In-house packing unit with categorized quality inspection",
  },
];

const ROCK_SALT_APPLICATIONS = [
  {
    index: "01",
    title: "Culinary & Nutrition",
    description:
      "Essential for human and animal nutrition—delivering clean taste and natural trace minerals without chemical anti-caking additives.",
  },
  {
    index: "02",
    title: "Water Softening Plants",
    description:
      "Removes calcium and magnesium hardness compounds in residential, commercial, and industrial water-softening systems.",
  },
  {
    index: "03",
    title: "Chemical & Oil/Gas Industry",
    description:
      "Core raw material for sodium bicarbonate, caustic soda, hydrochloric acid, chlorine, soap, glazes, and metallurgical flux.",
  },
  {
    index: "04",
    title: "Winter Road De-Icing",
    description:
      "Lowers the melting point of ice during winter months to keep northern highways, streets, and thoroughfares clear.",
  },
];

const ADDITIVES_AVOIDED = [
  "Silicon Aluminates",
  "Potassium Iodide",
  "Tricalcium Phosphate",
  "Magnesium Carbonate",
  "Sodium Bicarbonate",
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Width Editorial Hero */}
      <section className="relative overflow-hidden bg-[#141414] text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/khewra-salt-mine.jpg"
            alt="Illuminated salt tunnel inside Khewra Salt Mines"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-[#141414]/70 to-[#141414]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-neutral-300"
          >
            <Link href="/" className="transition-colors hover:text-[#EF5B3F]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
            <span className="font-semibold text-white">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-[#EF5B3F] uppercase">
              <span className="h-0.5 w-6 bg-[#EF5B3F]" aria-hidden="true" />
              <span>Natural Salt Company</span>
            </p>

            <h1 className="mt-3 font-serif text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Crafted in Khewra.
              <span className="block text-[#EF5B3F]">Exported Worldwide.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              Leading manufacturer and worldwide exporter of Himalayan salt
              products—combining mine-direct sourcing, an in-house packing unit,
              and dedicated quality control.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/products" variant="primary" size="lg">
                Explore Our Products
              </Button>
              <Link
                href="/contact#inquiry"
                className="inline-flex items-center justify-center gap-2 border border-white/60 bg-white/10 px-7 py-3 text-base font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#2B2B2B]"
              >
                <span>Request Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Key Figures Bar */}
        <div className="relative z-10 border-t border-white/15 bg-black/45 backdrop-blur-xs">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {KEY_FIGURES.map((item) => (
              <div key={item.label} className="px-4 py-5 sm:px-6 lg:px-8">
                <p className="font-serif text-2xl font-bold text-white sm:text-3xl">
                  {item.value}
                  <span className="ml-2 font-sans text-xs font-bold tracking-wider text-[#EF5B3F] uppercase">
                    {item.unit}
                  </span>
                </p>
                <p className="mt-1 text-xs font-medium text-neutral-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Sticky Editorial Story + Product Capabilities Matrix */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                Who We Are
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
                Built for Scale, Inspected for Purity
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#777777]">
                From raw Himalayan rock salt lumps and granulated food grades to
                hundreds of sculpted salt lamp designs, we manage sourcing,
                carving, packing, and export grading under one roof.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#777777]">
                Our dedicated packing facility and internal QC department
                ensure every lamp, crystal, and bulk container meets strict
                international buyer specifications.
              </p>
              <div className="mt-8">
                <Button href="/products" variant="primary" size="md">
                  Check Out Our Products
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-neutral-200">
              <Image
                src="/images/7028658725918ea50cec64b99b0ac7a3.jpg"
                alt="Hand-crafted Himalayan salt lamp and crystal display"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#141414]/90 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase">
                In-House Packing &amp; QC Facility
              </div>
            </div>

            <div className="border border-neutral-200 bg-[#EDEDED]/35">
              <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
                <h3 className="text-xs font-bold tracking-[0.14em] text-[#2B2B2B] uppercase">
                  Manufacturing &amp; Product Capabilities
                </h3>
                <span className="text-xs font-semibold text-[#EF5B3F]">
                  6 Core Lines
                </span>
              </div>
              <dl className="divide-y divide-neutral-200">
                {LAMP_VARIETIES.map((item) => (
                  <div
                    key={item.name}
                    className="grid grid-cols-1 gap-1 border-l-2 border-l-transparent px-6 py-4 transition-colors hover:border-l-[#EF5B3F] hover:bg-white sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-sm font-bold text-[#2B2B2B] sm:col-span-5">
                      {item.name}
                    </dt>
                    <dd className="text-sm text-[#777777] sm:col-span-7">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Deep Brown Editorial Heritage Band */}
      <section className="bg-[#141414] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="border-l-4 border-[#EF5B3F] pl-6 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase">
              Geological &amp; Historical Legacy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              &ldquo;Salarium&rdquo; — Worth Its Weight in History
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              Ancient cultures traded salt cakes as currency, and the word
              &ldquo;salary&rdquo; originates from the Latin{" "}
              <em className="text-white">salarium</em>—the salt wages paid to
              Roman soldiers.
            </p>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-neutral-200 lg:col-span-7">
            <p>
              Like natural spring water, the biophysical quality of natural
              crystalline salt depends directly on its geological origin. Salt
              is vital for both humans and animals, and Pakistan&apos;s mineral
              landscape spans ancient Himalayan rock salt seams alongside a
              700 km coastal sea-salt belt (producing over 1,400 tons per day)
              and lake deposits in Tharparkar and Rahim Yar Khan (200 tons per
              day).
            </p>
            <p>
              Common salt—sodium chloride (NaCl)—is obtained either by
              evaporating sea water or by mining ancient mineral rock salt
              deposits formed over millions of years.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Why Rock Salt? + 01-04 Application Grid */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                Unrefined Advantage
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
                Why Rock Salt Over Processed Sea Salt?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#777777]">
                Natural Himalayan rock salt is free from heat processing and
                synthetic chemical additives—preserving its pure crystalline
                structure from mine to table.
              </p>

              <div className="mt-6 border border-neutral-200 bg-[#EDEDED]/60 p-5">
                <p className="text-xs font-bold tracking-wider text-[#2B2B2B] uppercase">
                  Free From Synthetic Additives Such As:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ADDITIVES_AVOIDED.map((additive) => (
                    <span
                      key={additive}
                      className="border border-neutral-300 bg-white px-3 py-1 text-xs font-medium text-[#2B2B2B]"
                    >
                      {additive}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-neutral-200">
                <Image
                  src="/images/3342498911ebf5fa88a5c6999fefebaa.jpg"
                  alt="Raw unrefined pink Himalayan rock salt crystals"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {ROCK_SALT_APPLICATIONS.map((app) => (
              <div
                key={app.index}
                className="flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#EDEDED]/40"
              >
                <div>
                  <span className="font-serif text-3xl font-bold text-[#EF5B3F]">
                    {app.index}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#2B2B2B]">
                    {app.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                    {app.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-10 bg-[#B5653A]/50" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What We're Working On — Asymmetric Bento Gallery */}
      <section className="border-t border-neutral-200 bg-[#EDEDED] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                Product Craftsmanship
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
                What We&apos;re Working On
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#EF5B3F] transition-colors hover:text-[#B5653A]"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {PRODUCTS.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                    ? "md:col-span-5"
                    : "md:col-span-3";
              return (
                <Link
                  key={item.slug}
                  href={`/products#${item.slug}`}
                  className={`group relative flex min-h-[220px] flex-col justify-end overflow-hidden bg-[#141414] sm:min-h-[260px] ${spanClass}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-end justify-between gap-3 p-5 text-white">
                    <div>
                      <h3 className="font-serif text-lg font-bold transition-colors group-hover:text-[#EF5B3F]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-neutral-200">
                        {item.shortDescription}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-white/70 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#EF5B3F]"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Full-Width CTA */}
      <ContactCta />
    </div>
  );
}
