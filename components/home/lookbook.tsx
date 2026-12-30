import { SafeImage } from "@/components/ui/safe-image";
import Link from "@/components/store-link";
import { CSSProperties } from "react";
import { Product } from "@/types";
import { withImage } from "@/lib/catalog";
import { Container } from "@/components/ui/container";
import { Currency } from "@/components/ui/currency";
import { Reveal } from "@/components/reveal";

// [column start, column span, row start, row span] on a 12-column grid, per item count.
type Cell = [number, number, number, number];
const top4: Cell[] = [[1, 5, 1, 5], [6, 4, 1, 3], [10, 3, 1, 5], [6, 4, 4, 2]];
const layouts: Record<number, Cell[]> = {
  3: [[1, 7, 1, 5], [8, 5, 1, 3], [8, 5, 4, 2]],
  4: top4,
  5: [...top4, [1, 12, 6, 3]],
  6: [...top4, [1, 6, 6, 3], [7, 6, 6, 3]],
  7: [...top4, [1, 3, 6, 3], [4, 5, 6, 3], [9, 4, 6, 3]],
};

interface LookbookProps {
  products: Product[];
}

// An asymmetric mosaic of real product images. Hover shows name and price; images drift on scroll.
export const Lookbook = ({ products }: LookbookProps) => {
  const pool = withImage(products);
  if (pool.length < 3) return null;
  const items = pool.slice(0, 7);
  const cells = layouts[items.length];

  return (
    <section id="lookbook" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="h-section">
            <span>Lookbook</span>
            <span>Every frame is a product in the catalog.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 lg:auto-rows-[clamp(64px,7.2vw,104px)] lg:grid-cols-12">
          {items.map((product, index) => {
            const [c, cs, r, rs] = cells[index];
            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                aria-label={`${product.name}, view product`}
                className={`group relative block overflow-hidden rounded-card border border-line bg-surface lg:aspect-auto lg:[grid-column:var(--c)] lg:[grid-row:var(--r)] ${
                  index === 0 ? "col-span-2 aspect-[4/3]" : "aspect-[4/5]"
                }`}
                style={{ "--c": `${c} / span ${cs}`, "--r": `${r} / span ${rs}` } as CSSProperties}
              >
                <div className={`parallax ${index % 2 ? "parallax-b" : "parallax-a"} absolute inset-x-0 -inset-y-[14%]`}>
                  <SafeImage
                    src={product.images[0].url}
                    alt=""
                    fill
                    sizes={cs >= 7 ? "60vw" : "(min-width: 1024px) 30vw, 50vw"}
                    className="object-cover object-center transition-transform duration-1000 ease-out-expo group-hover:scale-[1.05]"
                  />
                </div>
                <div className="absolute inset-x-2 bottom-2 flex translate-y-3 items-center justify-between gap-3 rounded-lg border border-line bg-surface/92 px-3 py-2 text-[13px] opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
                  <span className="truncate font-medium text-ink">{product.name}</span>
                  <Currency value={product.price} className="shrink-0 text-[13px] text-ink-2" />
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
