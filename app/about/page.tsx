import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactCta } from "@/components/home/ContactCta";
import { getPagesConfig, getProducts, getSiteConfig } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Natural Salt Company is a manufacturer and worldwide exporter of Himalayan salt, crafted salt lamps, granulated salt, bath salt, and industrial rock salt from Pakistan.",
};

export default async function AboutPage() {
  const [pages, site, products] = await Promise.all([
    getPagesConfig(),
    getSiteConfig(),
    getProducts(),
  ]);
  const a = pages.about;

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#141414] text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src={a.heroImage}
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
              <span>{a.heroEyebrow}</span>
            </p>

            <h1 className="mt-3 font-serif text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {a.heroTitle}
              <span className="block text-[#EF5B3F]">{a.heroTitleHighlight}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              {a.heroSubtitle}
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

        <div className="relative z-10 border-t border-white/15 bg-black/45 backdrop-blur-xs">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {a.keyFigures.map((item) => (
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

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                {a.whoWeAreEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
                {a.whoWeAreTitle}
              </h2>
              {a.whoWeAreParagraphs.map((para, idx) => (
                <p key={idx} className="mt-4 text-base leading-relaxed text-[#777777]">
                  {para}
                </p>
              ))}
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
                src={a.whoWeAreImage}
                alt={a.whoWeAreImageCaption}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#141414]/90 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase">
                {a.whoWeAreImageCaption}
              </div>
            </div>

            <div className="border border-neutral-200 bg-[#EDEDED]/35">
              <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
                <h3 className="text-xs font-bold tracking-[0.14em] text-[#2B2B2B] uppercase">
                  Manufacturing &amp; Product Capabilities
                </h3>
                <span className="text-xs font-semibold text-[#EF5B3F]">
                  {a.lampVarieties.length} Core Lines
                </span>
              </div>
              <dl className="divide-y divide-neutral-200">
                {a.lampVarieties.map((item) => (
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

      <section className="bg-[#141414] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="border-l-4 border-[#EF5B3F] pl-6 lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase">
              {a.heritageEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              {a.heritageTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              {a.heritageQuoteNote}
            </p>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-neutral-200 lg:col-span-7">
            {a.heritageParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                {a.whyRockSaltEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#2B2B2B] sm:text-4xl">
                {a.whyRockSaltTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#777777]">
                {a.whyRockSaltDescription}
              </p>

              <div className="mt-6 border border-neutral-200 bg-[#EDEDED]/60 p-5">
                <p className="text-xs font-bold tracking-wider text-[#2B2B2B] uppercase">
                  Free From Synthetic Additives Such As:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {a.additivesAvoided.map((additive) => (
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
                  src={a.whyRockSaltImage}
                  alt={a.whyRockSaltTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {a.applications.map((app) => (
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

      <section className="border-t border-neutral-200 bg-[#EDEDED] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                {a.showcaseEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
                {a.showcaseTitle}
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
            {products.slice(0, 6).map((item, idx) => {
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

      <ContactCta contactCta={site.homepage.contactCta} />
    </div>
  );
}
