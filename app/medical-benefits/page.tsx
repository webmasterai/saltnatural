import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, Layers, Sparkles, Wind } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactCta } from "@/components/home/ContactCta";
import { getPagesConfig, getSiteConfig } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Medical Benefits & Salt Therapy",
  description:
    "Explore Himalayan salt room halotherapy, respiratory wellness environments, and natural trace mineral composition.",
};

const PILLAR_ICONS = [Wind, Sparkles, Layers];

export default async function MedicalBenefitsPage() {
  const [pages, site] = await Promise.all([getPagesConfig(), getSiteConfig()]);
  const mb = pages.medicalBenefits;

  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-xs font-medium text-[#777777]"
          >
            <Link href="/" className="transition-colors hover:text-[#EF5B3F]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#2B2B2B]">Medical Benefits</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                <span className="h-0.5 w-6 bg-[#EF5B3F]" aria-hidden="true" />
                <span>{mb.introEyebrow}</span>
              </p>

              <h1 className="mt-3 font-serif text-3xl leading-[1.1] font-bold tracking-tight text-[#2B2B2B] sm:text-5xl">
                {mb.introTitle}
                <span className="block text-[#EF5B3F]">{mb.introTitleHighlight}</span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#777777]">
                {mb.introDescription}
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-[#2B2B2B]">
                {mb.introBullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href="/contact#inquiry" variant="primary" size="lg">
                  {mb.introCtaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-neutral-200 shadow-md">
                <Image
                  src={mb.introImage}
                  alt={mb.introTitle}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EDEDED] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
              {mb.pillarsEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
              {mb.pillarsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 md:grid-cols-3">
            {mb.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={pillar.index} className="bg-white p-8">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center bg-[#FFF0E9] text-[#EF5B3F]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-serif text-3xl font-bold text-neutral-300">
                      {pillar.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#2B2B2B]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="minerals" className="scroll-mt-20 bg-[#141414] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase">
              {mb.mineralsEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              {mb.mineralsTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-300">
              {mb.mineralsDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-7">
            {mb.minerals.map((mineral) => (
              <div key={mineral.name} className="bg-[#141414] p-6">
                <span className="inline-block border border-[#EF5B3F]/40 bg-[#EF5B3F]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#EF5B3F]">
                  {mineral.symbol}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">{mineral.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
                  {mineral.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
              {mb.lampBenefitsEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
              {mb.lampBenefitsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-5">
            {mb.lampBenefits.map((benefit) => (
              <div key={benefit.num} className="bg-white p-6">
                <span className="font-serif text-2xl font-bold text-[#EF5B3F]">
                  {benefit.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#2B2B2B]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#777777]">
                  {benefit.detail}
                </p>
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
                {mb.wellnessEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#2B2B2B] sm:text-4xl">
                {mb.wellnessTitle}
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#EF5B3F] transition-colors hover:text-[#B5653A]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {mb.wellnessLines.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden border border-neutral-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEDED]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-bold text-[#2B2B2B] transition-colors group-hover:text-[#EF5B3F]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#777777]">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCta contactCta={site.homepage.contactCta} />
    </div>
  );
}
