import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { getPagesConfig, getProducts, getSiteConfig } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Natural Salt for bulk Himalayan salt export quotations, private-label packaging, and compliance documentation.",
};

interface ContactPageProps {
  searchParams: Promise<{ product?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [{ product }, pages, site, products] = await Promise.all([
    searchParams,
    getPagesConfig(),
    getSiteConfig(),
    getProducts(),
  ]);
  const c = pages.contactPage;
  const f = site.footer;

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src={c.heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/90 via-[#141414]/75 to-[#141414]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-xs font-medium text-neutral-300"
          >
            <Link href="/" className="transition-colors hover:text-[#EF5B3F]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
            <span className="font-semibold text-white">Contact Us</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-[#EF5B3F] uppercase">
              <span className="h-0.5 w-6 bg-[#EF5B3F]" aria-hidden="true" />
              <span>{c.heroEyebrow}</span>
            </p>
            <h1 className="mt-3 font-serif text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl">
              {c.heroTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              {c.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#EDEDED] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div id="inquiry" className="scroll-mt-24 lg:col-span-7">
            <InquiryForm initialProduct={product ?? ""} products={products} />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-neutral-200 bg-white p-7 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFF0E9] text-[#EF5B3F]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#2B2B2B]">
                    Head Office &amp; Mine Sourcing
                  </h2>
                  <p className="mt-1.5 text-sm font-semibold text-[#2B2B2B]">
                    {f.headOffice.companyName}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#777777]">
                    {f.headOffice.address}
                  </p>
                  <div className="mt-3 space-y-1 text-xs text-[#777777]">
                    <p>
                      <span className="font-semibold text-[#2B2B2B]">Mob:</span>{" "}
                      {f.contact.mob1} / {f.contact.mob2}
                    </p>
                    <p>
                      <span className="font-semibold text-[#2B2B2B]">Phone:</span>{" "}
                      {f.headOffice.phone} &bull;{" "}
                      <span className="font-semibold text-[#2B2B2B]">Fax:</span>{" "}
                      {f.headOffice.fax}
                    </p>
                    <p>
                      <span className="font-semibold text-[#2B2B2B]">Email:</span>{" "}
                      {f.contact.infoEmail}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-neutral-200 bg-white p-7 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[#FFF0E9] text-[#EF5B3F]">
                  <PackageCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#2B2B2B]">
                    {c.packingTitle}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#777777]">
                    {c.packingDescription}
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-neutral-200 bg-[#141414] p-7 text-white shadow-xs">
              <div className="mb-5 flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#EF5B3F]" aria-hidden="true" />
                <h2 className="font-serif text-xl font-bold text-white">
                  {c.processTitle}
                </h2>
              </div>

              <div className="space-y-4">
                {c.processSteps.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3.5 border-t border-white/15 pt-4 first:border-t-0 first:pt-0"
                  >
                    <span className="font-serif text-lg font-bold text-[#EF5B3F]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-neutral-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                {c.mapEyebrow}
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#2B2B2B] sm:text-3xl">
                {c.mapTitle}
              </h2>
            </div>
            <p className="text-sm text-[#777777]">{c.mapSubtitle}</p>
          </div>

          <div className="overflow-hidden border border-neutral-200 bg-[#EDEDED]">
            <iframe
              title={c.mapTitle}
              src={c.mapEmbedUrl}
              className="h-[280px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="mt-4 flex flex-col items-start justify-between gap-3 border border-neutral-200 bg-[#FAFAFA] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5 text-sm text-[#2B2B2B]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
              <span>
                <strong className="font-semibold">{f.headOffice.companyName}:</strong>{" "}
                {f.headOffice.address}
              </span>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=32.6410,73.0080"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#2B2B2B] uppercase transition-colors hover:border-[#EF5B3F] hover:text-[#EF5B3F]"
            >
              <span>Open in Google Maps</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-[#EDEDED] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#2B2B2B]">
              {c.resourcesTitle}
            </h2>
            <p className="mt-1 text-sm text-[#777777]">{c.resourcesSubtitle}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:border-[#EF5B3F] hover:text-[#EF5B3F]"
            >
              <span>Product Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/salt-mines"
              className="inline-flex items-center gap-2 border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:border-[#EF5B3F] hover:text-[#EF5B3F]"
            >
              <span>Khewra Salt Mines</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
