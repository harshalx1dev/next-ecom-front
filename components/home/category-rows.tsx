import { SafeImage } from "@/components/ui/safe-image";
import Link from "@/components/store-link";
import { ArrowRight } from "lucide-react";
import { CSSProperties } from "react";
import { CategoryGroup, pad2, withImage } from "@/lib/catalog";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/reveal";

interface CategoryRowsProps {
  groups: CategoryGroup[];
}

// Full-width rows, one per category. The numeral is the category's real product count.
export const CategoryRows = ({ groups }: CategoryRowsProps) => {
  if (!groups.length) return null;
  const total = groups.reduce((sum, group) => sum + group.count, 0);

  return (
    <section id="categories" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="h-section">
            <span>Browse by category</span>
            <span>
              {groups.length} {groups.length === 1 ? "category" : "categories"}, {total} {total === 1 ? "product" : "products"}.
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 border-t border-line">
          {groups.map(({ category, items, count }, index) => {
            const thumbs = withImage(items).slice(0, 4);
            const billboard = category.billboard?.imageUrl;
            return (
              <Reveal key={category.id} index={Math.min(index, 3)}>
                <Link
                  href={`/categories/${category.id}`}
                  className="cat-row group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-5 overflow-hidden border-b border-line px-1 pr-4 py-7 sm:gap-x-8 sm:py-9 lg:grid-cols-[auto_1fr_auto_auto] lg:gap-x-12"
                >
                  {billboard && (
                    <span
                      aria-hidden="true"
                      className="row-reveal pointer-events-none absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${JSON.stringify(billboard)})` }}
                    >
                      <span className="absolute inset-0 bg-ground/80" />
                    </span>
                  )}
                  <span aria-hidden="true" className="row-line pointer-events-none absolute inset-x-0 bottom-0 h-px bg-mint shadow-[0_0_12px_var(--mint)]" />

                  <span aria-hidden="true" className="numeral relative text-[clamp(4.2rem,11vw,9rem)]">
                    {pad2(count)}
                  </span>

                  <span className="relative min-w-0">
                    <span className="display block text-[clamp(2rem,4.6vw,4.2rem)] text-ink">{category.name}</span>
                    <span className="mono mt-2 block text-[13px] text-dim group-hover:text-ink-2 group-focus-visible:text-ink-2">
                      {count} {count === 1 ? "product" : "products"}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="arrow relative grid size-12 place-items-center rounded-full border border-line text-ink sm:size-14 lg:order-last"
                  >
                    <ArrowRight size={20} strokeWidth={1.8} />
                  </span>

                  {thumbs.length > 0 && (
                    <span
                      aria-hidden="true"
                      className="relative col-span-3 flex items-center pl-3 lg:col-span-1 lg:pl-0"
                    >
                      {thumbs.map((product, i) => (
                        <span
                          key={product.id}
                          className="thumb relative -ml-3 block aspect-[4/5] w-14 overflow-hidden rounded-lg border-2 border-ground bg-raised shadow-[var(--lift)] first:ml-0 sm:w-16 lg:w-20"
                          style={{ "--k": i - (thumbs.length - 1) / 2 } as CSSProperties}
                        >
                          <SafeImage src={product.images[0].url} alt="" fill sizes="80px" className="object-cover" />
                        </span>
                      ))}
                    </span>
                  )}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
