import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ChevronRight } from "lucide-react";
import { getProducts, getSiteConfig } from "@/lib/cms/store";
import { ContactCta } from "@/components/home/ContactCta";

export const dynamic = "force-dynamic";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.title,
    description: product.fullDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const [products, site] = await Promise.all([getProducts(), getSiteConfig()]);
  const index = products.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const product = products[index];
  const prevProduct = products[(index - 1 + products.length) % products.length];
  const nextProduct = products[(index + 1) % products.length];
  const related = products
    .filter((p) => p.group === product.group && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="bg-white">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#141414] py-12 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-25" aria-hidden="true">
          <Image
            src={product.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/85 to-[#141414]/60" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-neutral-300"
            >
              <Link href="/" className="transition-colors hover:text-[#EF5B3F]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
              <Link href="/products" className="transition-colors hover:text-[#EF5B3F]">
                Products
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
              <span className="font-semibold text-white">{product.title}</span>
            </nav>

            <p className="text-xs font-bold tracking-[0.16em] text-[#EF5B3F] uppercase">
              {product.groupLabel}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
              {product.title}
            </h1>
          </div>

          {/* Prev / Next Product Controls */}
          <div className="flex items-center gap-2">
            <Link
              href={`/products/${prevProduct.slug}`}
              aria-label={`Previous product: ${prevProduct.title}`}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-white/10 text-white transition-colors hover:border-[#EF5B3F] hover:bg-[#EF5B3F]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/products/${nextProduct.slug}`}
              aria-label={`Next product: ${nextProduct.title}`}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/30 bg-white/10 text-white transition-colors hover:border-[#EF5B3F] hover:bg-[#EF5B3F]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {product.gallery && product.gallery.length > 0 && (
          <div className="mt-12 border-t border-neutral-200 pt-10">
            <h3 className="mb-5 font-serif text-xl font-bold text-[#2B2B2B]">
              Product Gallery
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {product.gallery.map((imgSrc, idx) => (
                <div
                  key={`${imgSrc}-${idx}`}
                  className="relative aspect-square overflow-hidden border border-neutral-200 bg-[#141414]"
                >
                  <Image
                    src={imgSrc}
                    alt={`${product.title} view ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Main Product Detail */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-neutral-200 bg-[#EDEDED] shadow-sm">
              <Image
                src={product.image}
                alt={product.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.16em] text-[#B5653A] uppercase">
              Product Description
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#2B2B2B] sm:text-3xl">
              {product.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#777777]">
              {product.fullDescription}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-neutral-200 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-bold tracking-wider text-[#B5653A] uppercase">
                  Available Grades &amp; Sizes
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#2B2B2B]">
                  {product.grades.map((g) => (
                    <li key={g} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wider text-[#B5653A] uppercase">
                  Export Packaging
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#2B2B2B]">
                  {product.packagingOptions.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-[#EF5B3F]" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {product.applications.length > 0 && (
              <div className="mt-6 border-t border-neutral-200 pt-6">
                <h3 className="text-xs font-bold tracking-wider text-[#B5653A] uppercase">
                  Applications
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="border border-neutral-200 bg-[#EDEDED]/60 px-3 py-1 text-xs font-medium text-[#2B2B2B]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/contact?product=${encodeURIComponent(product.title)}#inquiry`}
                className="inline-flex items-center gap-2 bg-[#EF5B3F] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B5653A]"
              >
                <span>Request Export Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#2B2B2B] transition-colors hover:border-[#2B2B2B]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Products</span>
              </Link>
            </div>
          </div>
        </div>

        {product.gallery && product.gallery.length > 0 && (
          <div className="mt-12 border-t border-neutral-200 pt-10">
            <h3 className="mb-5 font-serif text-xl font-bold text-[#2B2B2B]">
              Product Gallery
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {product.gallery.map((imgSrc, idx) => (
                <div
                  key={`${imgSrc}-${idx}`}
                  className="relative aspect-square overflow-hidden border border-neutral-200 bg-[#141414]"
                >
                  <Image
                    src={imgSrc}
                    alt={`${product.title} view ${idx + 1}`}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-neutral-200 bg-[#EDEDED] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-serif text-2xl font-bold text-[#2B2B2B]">
              Related {product.groupLabel}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group overflow-hidden border border-neutral-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-bold text-[#2B2B2B] group-hover:text-[#EF5B3F]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#777777]">
                      {item.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCta contactCta={site.homepage.contactCta} />
    </div>
  );
}
