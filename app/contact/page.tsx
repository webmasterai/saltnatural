import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/contact/InquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Natural Salt for bulk Himalayan salt export quotations, private-label packaging, and compliance documentation.",
};

interface ContactPageProps {
  searchParams: Promise<{ product?: string }>;
}

const EXPORT_PROCESS = [
  {
    step: "01",
    title: "Specification Review",
    detail: "Share your required salt grade, mesh size, lamp shape, or private-label format.",
  },
  {
    step: "02",
    title: "Packing & QC Confirmation",
    detail: "Our in-house packing and QC team confirms bag/carton specs and compliance docs.",
  },
  {
    step: "03",
    title: "FOB / CIF Quotation",
    detail: "Receive tailored pricing, container loadability, and export dispatch timelines.",
  },
];

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { product } = await searchParams;

  return (
    <div className="bg-white">
      {/* Modern Contact Hero Banner */}
      <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/crousel-1.jfif"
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
              <span>Global Export &amp; B2B Desk</span>
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
              Partner With Natural Salt
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              Request FOB or CIF export quotations, private-label packaging
              specs, or sample dispatches directly from our Khewra sourcing
              and packing facility.
            </p>
          </div>
        </div>
      </section>

      {/* Main Export Inquiry Workspace */}
      <section className="bg-[#EDEDED] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div id="inquiry" className="scroll-mt-24 lg:col-span-7">
            <InquiryForm initialProduct={product ?? ""} />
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
                    Mian Kabir International
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#777777]">
                    Karimia Building Khewra (Distt. Jhelum), Pakistan.
                  </p>
                  <div className="mt-3 space-y-1 text-xs text-[#777777]">
                    <p>
                      <span className="font-semibold text-[#2B2B2B]">Mob:</span>{" "}
                      +92-300-7674041 / +92 333 222 8221
                    </p>
                    <p>
                      <span className="font-semibold text-[#2B2B2B]">Phone:</span>{" "}
                      +92-544-231147 &bull;{" "}
                      <span className="font-semibold text-[#2B2B2B]">Fax:</span>{" "}
                      +92-544-231616
                    </p>
                    <p>
                      <span className="font-semibold text-[#2B2B2B]">Email:</span>{" "}
                      info@saltnatural.com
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
                    In-House Packing &amp; QC
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#777777]">
                    Dedicated packing unit for 25 kg export sacks, 1 MT totes,
                    custom retail pouches, and foam-protected salt lamp cartons.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-neutral-200 bg-[#141414] p-7 text-white shadow-xs">
              <div className="mb-5 flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#EF5B3F]" aria-hidden="true" />
                <h2 className="font-serif text-xl font-bold text-white">
                  How Export Inquiries Work
                </h2>
              </div>

              <div className="space-y-4">
                {EXPORT_PROCESS.map((item) => (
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

      {/* Embedded Location Map */}
      <section className="border-t border-neutral-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
                Location
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#2B2B2B] sm:text-3xl">
                Khewra Salt Range, Pakistan
              </h2>
            </div>
            <p className="text-sm text-[#777777]">
              Khewra / Pind Dadan Khan, District Jhelum, Punjab
            </p>
          </div>

          <div className="overflow-hidden border border-neutral-200 bg-[#EDEDED]">
            <iframe
              title="Map of Khewra Salt Mines, Pind Dadan Khan, Punjab, Pakistan"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.9700%2C32.6150%2C73.0400%2C32.6650&layer=mapnik&marker=32.6410%2C73.0080"
              className="h-[360px] w-full border-0 sm:h-[420px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Bottom Helpful Resources Strip */}
      <section className="border-t border-neutral-200 bg-[#EDEDED] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#2B2B2B]">
              Review Specifications Before Ordering
            </h2>
            <p className="mt-1 text-sm text-[#777777]">
              Explore our complete catalog of grades, packaging formats, and mine heritage.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:border-[#EF5B3F] hover:text-[#EF5B3F]"
            >
              <span>Product Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/salt-mines"
              className="inline-flex items-center gap-2 border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:border-[#EF5B3F] hover:text-[#EF5B3F]"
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
