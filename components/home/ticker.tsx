import { Category, Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { groupByCategory, priceRange, uniqueColors, uniqueSizes } from "@/lib/catalog";

interface TickerProps {
  categories: Category[];
  products: Product[];
}

type Fact = { key: string; node: React.ReactNode };

// A slow mono marquee of facts that are true of this catalog. Pauses on hover; static under reduced motion.
export const Ticker = ({ categories, products }: TickerProps) => {
  if (!products.length) return null;

  const facts: Fact[] = [];

  groupByCategory(categories, products)
    .filter((group) => group.count > 0)
    .forEach((group) =>
      facts.push({
        key: `cat-${group.category.id}`,
        node: (
          <>
            {group.category.name} <span className="text-dim">{group.count} {group.count === 1 ? "product" : "products"}</span>
          </>
        ),
      })
    );

  const range = priceRange(products);
  if (range) {
    facts.push({
      key: "price",
      node: (
        <>
          <span className="text-dim">from</span> {formatPrice(range.min)} <span className="text-dim">to</span> {formatPrice(range.max)}
        </>
      ),
    });
  }

  uniqueColors(products)
    .slice(0, 8)
    .forEach((color) =>
      facts.push({
        key: `color-${color.name}`,
        node: (
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
              style={{ backgroundColor: color.value }}
            />
            {color.name}
          </span>
        ),
      })
    );

  const sizes = uniqueSizes(products);
  if (sizes.length) {
    facts.push({
      key: "sizes",
      node: (
        <>
          <span className="text-dim">sizes</span> {sizes.slice(0, 8).map((size) => size.value || size.name).join(" ")}
        </>
      ),
    });
  }

  const row = (hidden: boolean, key: string) => (
    <ul
      key={key}
      className="flex shrink-0 items-center"
      {...(hidden ? { "aria-hidden": true, "data-dup": true } : {})}
    >
      {facts.map((fact) => (
        <li key={fact.key} className="flex items-center whitespace-nowrap text-[13px] text-ink-2">
          <span className="px-6">{fact.node}</span>
          <span aria-hidden="true" className="size-1 rotate-45 bg-mint/60" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Catalog at a glance" className="mono overflow-hidden border-y border-line bg-surface/40 py-4">
      <div className="marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {[0, 1, 2].map((rep) => row(half + rep > 0, `${half}-${rep}`))}
          </div>
        ))}
      </div>
    </section>
  );
};
