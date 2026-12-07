import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import type { SiteConfig } from "@/lib/cms/types";
import type { ProductItem } from "@/lib/data";

interface ProductsSectionProps {
  section: SiteConfig["homepage"]["productsSection"];
  products: ProductItem[];
}

export function ProductsSection({ section, products }: ProductsSectionProps) {
  const slugSet = new Set(section.featuredSlugs);
  const featured = products.filter((p) => slugSet.has(p.slug));
  const list = featured.length > 0 ? featured : products.slice(0, 6);

  return (
    <section id="products" className="bg-[#EDEDED] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.heading}
          align="center"
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
