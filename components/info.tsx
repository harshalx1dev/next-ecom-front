"use client";

import { Minus, Plus } from "lucide-react";
import Link from "@/components/store-link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Product } from "@/types";
import { cn } from "@/lib/utils";
import { variantLabel } from "@/hooks/use-cart";
import { AddToCartButton } from "./add-to-cart";
import { Currency } from "./ui/currency";
import { StockLine, VariantPicker } from "./variant-picker";

interface InfoProps {
  product: Product;
  /** "page" adds the mobile sticky buy bar; "modal" is the quick-view version. */
  variant?: "page" | "modal";
}

const stepperButton =
  "grid size-11 cursor-pointer place-items-center text-ink transition-colors duration-300 hover:bg-raised focus-visible:-outline-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent";

export const Info = ({ product, variant = "page" }: InfoProps) => {
  const [quantity, setQuantity] = useState(1);
  const [barVisible, setBarVisible] = useState(false);
  const mainButton = useRef<HTMLDivElement>(null);
  const Heading = variant === "page" ? "h1" : "h2";

  const variants = useMemo(() => product.variants ?? [], [product.variants]);
  const hasVariants = variants.length > 0;
  // Start on the first variant that can be bought; a fully sold-out product shows its first variant.
  const [pick, setPick] = useState(() => {
    const first = variants.find((item) => item.stock > 0) ?? variants[0];
    return { sizeId: first?.sizeId ?? "", colorId: first?.colorId ?? "" };
  });
  const selected = variants.find((item) => item.sizeId === pick.sizeId && item.colorId === pick.colorId);
  const soldOut = hasVariants ? !selected || selected.stock <= 0 : undefined;
  const maxQuantity = selected ? Math.max(1, Math.min(99, selected.stock)) : 99;
  const shown = Math.min(quantity, maxQuantity);

  const chooseSize = (sizeId: string) => {
    // Keep the colour when this size has it in stock, otherwise move to the first colour that is.
    const same = variants.find((item) => item.sizeId === sizeId && item.colorId === pick.colorId && item.stock > 0);
    const next = same ?? variants.find((item) => item.sizeId === sizeId && item.stock > 0);
    if (next) setPick({ sizeId, colorId: next.colorId });
  };

  // The sticky buy bar appears once the main button is out of view.
  useEffect(() => {
    if (variant !== "page") return;
    const node = mainButton.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setBarVisible(!entry.isIntersecting), { threshold: 0 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [variant]);

  return (
    <div>
      <Heading className="display text-[clamp(2.2rem,4.2vw,3.6rem)] text-ink">{product.name}</Heading>
      <p className="mt-5">
        <Currency value={product.price} className="text-3xl" />
      </p>

      {hasVariants && (
        <VariantPicker
          variants={variants}
          sizeId={pick.sizeId}
          colorId={pick.colorId}
          onSizeChange={chooseSize}
          onColorChange={(colorId) => setPick((current) => ({ ...current, colorId }))}
        />
      )}
      {hasVariants && <StockLine stock={selected?.stock} />}

      <dl
        className={cn(
          "divide-y divide-line border-y border-line text-[15px]",
          hasVariants ? "mt-6" : "mt-8",
          hasVariants && !product.category?.name && "hidden"
        )}
      >
        {product.category?.name && (
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-dim">Category</dt>
            <dd className="text-ink">
              <Link
                href={`/categories/${product.category.id}`}
                className="-my-3.5 inline-block rounded-sm py-3.5 underline decoration-line underline-offset-4 transition-colors duration-300 hover:decoration-mint"
              >
                {product.category.name}
              </Link>
            </dd>
          </div>
        )}
        {!hasVariants && (
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-dim">Size</dt>
          <dd className="mono text-ink">
            {product.size?.name}
            {product.size?.value ? <span className="text-dim"> / {product.size.value}</span> : null}
          </dd>
        </div>
        )}
        {!hasVariants && (
        <div className="flex items-center justify-between gap-4 py-3.5">
          <dt className="text-dim">Colour</dt>
          <dd className="flex items-center gap-2.5 text-ink">
            <span
              aria-hidden="true"
              className="size-4 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
              style={{ backgroundColor: product.color?.value }}
            />
            {product.color?.name}
            <span className="mono text-dim">{product.color?.value}</span>
          </dd>
        </div>
        )}
      </dl>

      <div ref={mainButton} className="mt-8 flex flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label="Quantity"
          className="inline-flex items-center overflow-hidden rounded-xl border border-line bg-surface"
        >
          <button
            type="button"
            className={stepperButton}
            aria-label="Decrease quantity"
            aria-disabled={shown <= 1}
            onClick={() => setQuantity(Math.max(1, shown - 1))}
          >
            <Minus aria-hidden="true" size={16} />
          </button>
          <span className="mono min-w-9 text-center text-[15px]" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Quantity </span>
            {shown}
          </span>
          <button
            type="button"
            className={stepperButton}
            aria-label="Increase quantity"
            aria-disabled={shown >= maxQuantity}
            onClick={() => setQuantity(Math.min(maxQuantity, shown + 1))}
          >
            <Plus aria-hidden="true" size={16} />
          </button>
        </div>
        <AddToCartButton
          product={product}
          quantity={shown}
          chosen={selected}
          soldOut={soldOut}
          flyFrom={variant === "page" ? "[data-fly-origin='gallery']" : undefined}
          className="min-w-44 flex-1 sm:flex-none"
        />
      </div>

      {variant === "page" && (
        <div
          data-buy-bar=""
          aria-hidden={!barVisible}
          inert={!barVisible}
          className={cn(
            "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-gutter pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-500 ease-out-expo lg:hidden",
            barVisible ? "translate-y-0" : "translate-y-full"
          )}
        >
          <div className="mx-auto flex max-w-[1440px] items-center gap-4">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-medium text-ink">{product.name}</p>
              <p className="flex min-w-0 items-baseline gap-2 text-[13px] text-ink-2">
                {selected && <span className="mono truncate">{variantLabel(selected)}</span>}
                <Currency value={Number(product.price) * shown} className="shrink-0" />
              </p>
            </div>
            <AddToCartButton product={product} quantity={shown} chosen={selected} soldOut={soldOut} size="sm" />
          </div>
        </div>
      )}
    </div>
  );
};
