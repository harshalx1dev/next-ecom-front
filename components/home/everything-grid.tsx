"use client";

import Link from "@/components/store-link";
import { ArrowRight } from "lucide-react";
import { CSSProperties, useState } from "react";
import { CategoryGroup } from "@/lib/catalog";
import { Product } from "@/types";
import { Container } from "@/components/ui/container";
import { NoResults } from "@/components/ui/no-results";
import { ProductCard } from "@/components/ui/product-card";
import { cn } from "@/lib/utils";

interface EverythingGridProps {
  products: Product[];
  groups: CategoryGroup[];
}

// Eight products with category chips. Filtering is instant; "See all" opens the full list.
export const EverythingGrid = ({ products, groups }: EverythingGridProps) => {
  const [active, setActive] = useState<string | null>(null);
  const filtered = active ? products.filter((product) => product.category?.id === active) : products;
  const shown = filtered.slice(0, 8);
  const chips = groups.filter((group) => group.count > 0);

  const tab = (selected: boolean) =>
    cn(
      "relative flex min-h-11 flex-none cursor-pointer items-center gap-2 whitespace-nowrap px-1 pr-5 text-[15px] font-medium transition-colors duration-300 focus-visible:-outline-offset-2",
      selected ? "text-ink" : "text-dim hover:text-ink"
    );

  return (
    <section id="everything" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="h-section">
            <span>Everything</span>
            <span>The whole catalog, one grid.</span>
          </h2>
          {filtered.length > 0 && (
            <Link
              href={active ? `/categories/${active}` : "/products"}
              className="group/see mono flex min-h-11 items-center gap-2 rounded-md text-[13px] text-ink transition-colors duration-300 hover:text-mint"
            >
              See all {filtered.length}
              <ArrowRight aria-hidden="true" size={16} className="transition-transform duration-300 ease-out-expo group-hover/see:translate-x-1" />
            </Link>
          )}
        </div>

        {chips.length > 0 && (
          <div role="group" aria-label="Filter by category" className="-mx-gutter mt-8 flex overflow-x-auto border-b border-line px-gutter [scrollbar-width:none]">
            <button type="button" aria-pressed={active === null} onClick={() => setActive(null)} className={tab(active === null)}>
              All <span className="mono text-xs text-dim">{products.length}</span>
              <span aria-hidden="true" className="tab-line absolute inset-x-0 bottom-0 h-0.5 bg-mint" style={{ right: "1.25rem" }} />
            </button>
            {chips.map((group) => (
              <button
                key={group.category.id}
                type="button"
                aria-pressed={active === group.category.id}
                onClick={() => setActive(group.category.id)}
                className={tab(active === group.category.id)}
              >
                {group.category.name} <span className="mono text-xs text-dim">{group.count}</span>
                <span aria-hidden="true" className="tab-line absolute inset-x-0 bottom-0 h-0.5 bg-mint" style={{ right: "1.25rem" }} />
              </button>
            ))}
          </div>
        )}

        <div className="mt-10">
          {shown.length === 0 ? (
            <NoResults title="No products yet" message="This store has not added any products. Check back soon." />
          ) : (
            <div key={active ?? "all"} className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 sm:gap-y-11 lg:grid-cols-4">
              {shown.map((product, index) => (
                <div key={product.id} className="pop-in" style={{ "--d": index } as CSSProperties}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};
