import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { ProductCatalogFilter } from "@/components/products/ProductCatalogFilter";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Natural Salt export products: Himalayan rock salt, table salt grind, black color salt, cooking slabs, sculpted salt lamps, bath salt chunks, and animal salt licks.",
};

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category } = await searchParams;

  return (
    <div className="bg-white">
      {/* Cinematic Products Hero Banner */}
      <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/crousel3.jfif"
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
            <span className="font-semibold text-white">Products</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-[#EF5B3F] uppercase">
              <span className="h-0.5 w-6 bg-[#EF5B3F]" aria-hidden="true" />
              <span>Export Catalog</span>
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-bold tracking-tight text-white uppercase sm:text-5xl">
              Salt Natural Products
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              Manufacturer and worldwide exporter of Himalayan rock salt,
              culinary cooking slabs, sculpted salt lamps, bath &amp; massage
              salts, and livestock mineral licks.
            </p>
          </div>
        </div>
      </section>

      {/* Main Filter & Catalog Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogFilter
            products={PRODUCTS}
            initialCategory={category ?? "all"}
          />
        </div>
      </section>

      <ContactCta />
    </div>
  );
}
