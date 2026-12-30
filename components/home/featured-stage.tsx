import { SafeImage } from "@/components/ui/safe-image";
import Link from "@/components/store-link";
import { CSSProperties } from "react";
import { Product } from "@/types";
import { AddToCartButton } from "@/components/add-to-cart";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/ui/product-card";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/custom-button";
import { Currency } from "@/components/ui/currency";

interface FeaturedStageProps {
  items: Product[];
}

// The first featured product large on a lit plinth, the rest in a scroll-snap rail.
export const FeaturedStage = ({ items }: FeaturedStageProps) => {
  if (!items.length) return null;
  const [lead, ...rest] = items;
  const image = lead.images?.[0]?.url;

  return (
    <section id="featured" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <h2 className="h-section">
            <span>Featured</span>
            <span>Picked by the store.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div
              className="plinth plinth-lg relative mx-auto max-w-[620px] lg:max-w-none"
              style={{ "--glow": lead.color?.value || undefined } as CSSProperties}
            >
              {/* offset line-work frame behind the stage */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 size-[calc(100%-12px)] overflow-visible"
              >
                <rect x="0.5" y="0.5" width="100%" height="100%" rx="18" className="line-art" />
              </svg>
              <Link
                href={`/products/${lead.id}`}
                data-fly-origin="stage"
                className="spill relative block aspect-[5/4] overflow-hidden rounded-card border border-line bg-surface sm:aspect-[4/3] lg:aspect-[5/4]"
                aria-label={`${lead.name}, view product`}
              >
                {image ? (
                  <SafeImage
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover object-center transition-transform duration-1000 ease-out-expo hover:scale-[1.03]"
                  />
                ) : null}
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5">
            <h3 className="display text-[clamp(2.2rem,4.4vw,3.8rem)] text-ink">{lead.name}</h3>
            <p className="mt-4">
              <Currency value={lead.price} className="text-3xl" />
            </p>

            <dl className="mt-8 divide-y divide-line border-y border-line text-[15px]">
              {lead.category?.name && (
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-dim">Category</dt>
                  <dd className="text-ink">
                    <Link href={`/categories/${lead.category.id}`} className="-my-3.5 inline-block rounded-sm py-3.5 underline decoration-line underline-offset-4 transition-colors duration-300 hover:decoration-mint">
                      {lead.category.name}
                    </Link>
                  </dd>
                </div>
              )}
              {lead.size?.name && (
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-dim">Size</dt>
                  <dd className="mono text-ink">
                    {lead.size.name}
                    {lead.size.value ? <span className="text-dim"> / {lead.size.value}</span> : null}
                  </dd>
                </div>
              )}
              {lead.color?.name && (
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-dim">Colour</dt>
                  <dd className="flex items-center gap-2.5 text-ink">
                    <span
                      aria-hidden="true"
                      className="size-3.5 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                      style={{ backgroundColor: lead.color.value }}
                    />
                    {lead.color.name}
                    <span className="mono text-dim">{lead.color.value}</span>
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <AddToCartButton product={lead} flyFrom="[data-fly-origin='stage']" />
              <ButtonLink href={`/products/${lead.id}`} variant="secondary" arrow>
                View details
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {rest.length > 0 && (
          <div className="mt-16">
            <div className="snap-rail" role="list" aria-label="More featured products">
              {rest.map((product) => (
                <div key={product.id} role="listitem" className="w-[62vw] max-w-[300px] sm:w-[280px]">
                  <ProductCard product={product} sizes="300px" />
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};
