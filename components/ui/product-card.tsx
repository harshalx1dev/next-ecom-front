"use client";

import { Product } from "@/types";
import { SafeImage } from "./safe-image";
import Link from "@/components/store-link";
import { useStoreHref } from "@/components/store-context";
import { useRouter } from "next/navigation";
import { Expand, ImageOff } from "lucide-react";
import { CSSProperties, MouseEvent, MouseEventHandler, useRef } from "react";
import { Currency } from "./currency";
import { AddToCartButton } from "@/components/add-to-cart";
import { navigateWithTransition } from "@/components/view-transition";
import usePreviewModal from "@/hooks/use-preview-modal";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
  /** Marks the image as above the fold. */
  priority?: boolean;
  sizes?: string;
}

const defaultSizes = "(min-width: 1280px) 22vw, (min-width: 1024px) 28vw, 50vw";

// A product on its plinth: its own colour spills as a floor glow, brightening on hover.
export const ProductCard = ({ product, className, priority, sizes = defaultSizes }: ProductCardProps) => {
  const router = useRouter();
  const toHref = useStoreHref();
  const { onOpen } = usePreviewModal();
  const frame = useRef<HTMLDivElement>(null);

  const primary = product?.images?.[0]?.url;
  const secondary = product?.images?.[1]?.url;
  const name = product?.name;
  const href = `/products/${product?.id}`;

  const onPreview: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.stopPropagation();
    onOpen(product);
  };

  const onNavigate = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (navigateWithTransition((target) => router.push(target), toHref(href), frame.current)) {
      event.preventDefault();
    }
  };

  return (
    <article className={cn("group relative", className)}>
      <div className="plinth" style={{ "--glow": product?.color?.value || undefined } as CSSProperties}>
        <div
          ref={frame}
          data-fly-origin
          className="spill relative aspect-[4/5] overflow-clip rounded-card border border-line bg-surface"
        >
          {primary ? (
            <>
              <SafeImage
                src={primary}
                alt=""
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover object-center transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
              />
              {secondary && (
                <SafeImage
                  fallback="none"
                  src={secondary}
                  alt=""
                  fill
                  sizes={sizes}
                  className="object-cover object-center opacity-0 transition-[opacity,transform] duration-500 ease-out-expo group-hover:scale-[1.04] group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-dim">
              <ImageOff aria-hidden="true" size={30} strokeWidth={1.4} />
            </div>
          )}

          <button
            type="button"
            onClick={onPreview}
            aria-label={`Quick view ${name}`}
            className="absolute right-3 top-3 z-10 grid size-10 translate-y-1 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 text-ink opacity-0 transition-[opacity,transform,background-color,color] duration-300 ease-out-expo hover:bg-mint hover:text-on-mint focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:size-11 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
          >
            <Expand aria-hidden="true" size={17} strokeWidth={1.8} />
          </button>

          <div className="absolute inset-x-3 bottom-3 z-10 translate-y-[72px] opacity-0 transition-[transform,opacity] duration-500 ease-out-expo focus-within:translate-y-0 focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
            <AddToCartButton product={product} variant="overlay" className="[@media(hover:none)]:h-11" />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
        <div className="min-w-0">
          <h3 className="font-medium leading-snug text-ink">
            <Link
              href={href}
              onClick={onNavigate}
              className="outline-none after:absolute after:inset-0 after:z-[1] after:rounded-card focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-mint"
            >
              {name}
            </Link>
          </h3>
          <div className="mt-1 flex items-center gap-2 text-sm text-dim">
            {product?.color?.value && (
              <span
                role="img"
                aria-label={`Colour: ${product.color.name}`}
                title={product.color.name}
                className="size-2.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                style={{ backgroundColor: product.color.value }}
              />
            )}
            <span className="truncate">{product?.category?.name}</span>
          </div>
        </div>
        <Currency value={product?.price} className="shrink-0 text-[15px]" />
      </div>
    </article>
  );
};
