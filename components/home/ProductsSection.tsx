import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import type { SiteConfig } from "@/lib/cms/types";
import type { ProductItem } from "@/lib/data";

interface ProductsSectionProps {
  section: SiteConfig["homepage"]["productsSection"];
  products: ProductItem[];
}

export function ProductsSection({ section, products }: ProductsSectionProps) {
  const productMap = new Map(products.map((p) => [p.slug, p]));
  const featured = section.featuredSlugs
    .map((slug) => productMap.get(slug))
    .filter((p): p is ProductItem => Boolean(p));
  const list = featured.length > 0 ? featured : products.slice(0, 6);

  return (
    <section id="products" className="bg-[#EDEDED] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow={section.eyebrow}
            title={section.heading}
            align="center"
            className="mb-12"
          />
        </MotionReveal>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((product, idx) => (
            <MotionReveal key={product.slug} delayMs={idx * 75}>
              <ProductCard product={product} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
