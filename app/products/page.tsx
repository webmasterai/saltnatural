import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getPagesConfig, getProducts, getSiteConfig } from "@/lib/cms/store";
import { ProductCatalogFilter } from "@/components/products/ProductCatalogFilter";
import { ContactCta } from "@/components/home/ContactCta";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Natural Salt export products: Himalayan rock salt, table salt grind, black color salt, cooking slabs, sculpted salt lamps, bath salt chunks, and animal salt licks.",
};

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const [{ category }, pages, products, site] = await Promise.all([
    searchParams,
    getPagesConfig(),
    getProducts(),
    getSiteConfig(),
  ]);
  const p = pages.productsPage;

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-[#141414] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src={p.heroImage}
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
              <span>{p.heroEyebrow}</span>
            </p>
            <h1 className="mt-3 font-serif text-3xl leading-[1.1] font-bold tracking-tight text-white uppercase sm:text-5xl">
              {p.heroTitle}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              {p.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogFilter
            products={products}
            initialCategory={category ?? "all"}
          />
        </div>
      </section>

      <ContactCta contactCta={site.homepage.contactCta} />
    </div>
  );
}
