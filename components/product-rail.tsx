import { Product } from "@/types";
import { ProductCard } from "./ui/product-card";

interface ProductRailProps {
  title: string;
  items: Product[];
}

// A scroll-snap row of product cards under a display heading.
export const ProductRail = ({ title, items }: ProductRailProps) => {
  if (!items.length) return null;

  return (
    <section aria-label={title} className="mt-20">
      <h2 className="h-section !text-[clamp(1.6rem,3vw,2.4rem)]">{title}</h2>
      <div className="snap-rail mt-8" role="list">
        {items.map((product) => (
          <div key={product.id} role="listitem" className="w-[60vw] max-w-[280px] sm:w-[260px]">
            <ProductCard product={product} sizes="280px" />
          </div>
        ))}
      </div>
    </section>
  );
};
