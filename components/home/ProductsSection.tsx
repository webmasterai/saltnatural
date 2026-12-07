import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/ui/ProductCard";
import { PRODUCTS } from "@/lib/data";

const HOMEPAGE_SLUGS = new Set([
  "himalayan-rock-salt",
  "crystal-white-table-salt",
  "salt-lamps-decor",
  "salt-cooking-slabs",
  "bath-spa-salt",
  "animal-lick-salt",
]);

export function ProductsSection() {
  const featuredProducts = PRODUCTS.filter((product) =>
    HOMEPAGE_SLUGS.has(product.slug)
  );

  return (
    <section id="products" className="bg-[#EDEDED] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Expertise"
          title="Premium Salt Products"
          align="center"
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
