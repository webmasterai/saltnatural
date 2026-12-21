import Image from "next/image";
import { Button } from "./Button";
import type { ProductItem } from "@/lib/data";

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-neutral-200/80 bg-white shadow-xs transition-shadow duration-200 [@media(hover:hover)]:hover:shadow-md">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#FFF0E9]">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-250 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col items-center p-6 text-center">
        <h3 className="text-lg font-bold text-[#2B2B2B]">{product.title}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#777777]">
          {product.shortDescription}
        </p>
        <div className="mt-5">
          <Button href={`/products#${product.slug}`} variant="outline" size="md">
            Read More
          </Button>
        </div>
      </div>
    </article>
  );
}
