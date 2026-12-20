import { Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "./ui/product-card";
import { Reveal } from "./reveal";

interface ProductGridProps {
  items: Product[];
  /** Desktop column count. Tablet and phone are always 2 up. */
  columns?: 3 | 4;
  priorityCount?: number;
}

export const ProductGrid = ({ items, columns = 4, priorityCount = 0 }: ProductGridProps) => {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 sm:gap-y-11",
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      )}
    >
      {items.map((item, index) => (
        <Reveal key={item.id} index={index % columns}>
          <ProductCard product={item} priority={index < priorityCount} />
        </Reveal>
      ))}
    </div>
  );
};
