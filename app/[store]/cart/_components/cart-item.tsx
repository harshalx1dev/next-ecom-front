"use client";

import { Currency } from "@/components/ui/currency";
import { IconButton } from "@/components/ui/icon-button";
import useCart, { CartItem as CartLine, lineKey } from "@/hooks/use-cart";
import type { CSSProperties, MouseEvent } from "react";
import { X, Minus, Plus } from "lucide-react";
import { SafeImage } from "@/components/ui/safe-image";
import Link from "@/components/store-link";

interface CartItemProps {
  item: CartLine;
}

const stepper =
  "grid size-11 cursor-pointer place-items-center text-ink transition-colors duration-300 hover:bg-raised focus-visible:-outline-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-transparent";

export const CartItem = ({ item }: CartItemProps) => {
  const { removeItem, increaseQuantity, decreaseQuantity } = useCart();
  const image = item.images?.[0]?.url;
  const key = lineKey(item);
  const atMax = item.maxStock !== undefined && item.quantity >= item.maxStock;

  // The removed row takes focus with it, so hand it to a neighbour (or the page heading).
  const onRemove = (event: MouseEvent<HTMLButtonElement>) => {
    const row = event.currentTarget.closest("li");
    const neighbour = row?.nextElementSibling ?? row?.previousElementSibling;
    removeItem(key);
    requestAnimationFrame(() => {
      const next = neighbour?.querySelector<HTMLElement>("button[aria-label^='Remove ']");
      (next ?? document.querySelector<HTMLElement>("main h1"))?.focus();
    });
  };

  return (
    <li className="flex gap-4 border-b border-line py-6 sm:gap-6">
      <div className="plinth shrink-0" style={{ "--glow": item.color?.value } as CSSProperties}>
        <div className="relative size-24 overflow-hidden rounded-xl border border-line bg-surface sm:size-36">
          {image && (
            <SafeImage
              fill
              sizes="(min-width: 640px) 144px, 96px"
              src={image}
              className="object-cover object-center"
              alt={item.name}
            />
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold leading-snug tracking-tight text-ink">
              <Link
                href={`/products/${item.id}`}
                className="-my-2.5 inline-block rounded-sm py-2.5 transition-colors duration-200 hover:text-mint"
              >
                {item.name}
              </Link>
            </p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2">
              {item.variantLabel ? (
                <span className="flex items-center gap-2">
                  {item.color?.value && (
                    <span
                      aria-hidden="true"
                      className="size-3 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                      style={{ backgroundColor: item.color.value }}
                    />
                  )}
                  <span className="mono text-[13px]">{item.variantLabel}</span>
                </span>
              ) : item.color?.value && (
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-3 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                    style={{ backgroundColor: item.color.value }}
                  />
                  {item.color?.name}
                </span>
              )}
              {!item.variantLabel && <span className="mono text-[13px]">Size {item.size?.name}</span>}
            </p>
            <p className="mono mt-1 text-[13px] text-dim">
              <Currency value={item.price} className="font-normal" /> each
            </p>
          </div>
          <IconButton
            label={`Remove ${item.name} from cart`}
            onClick={onRemove}
            icon={<X aria-hidden="true" size={18} />}
            className="-mr-2 -mt-2 border-transparent bg-transparent"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {/* Quantity controls */}
          <div
            className="inline-flex shrink-0 items-center overflow-hidden rounded-xl border border-line bg-surface"
            role="group"
            aria-label={`Quantity for ${item.name}`}
          >
            <button
              type="button"
              onClick={() => decreaseQuantity(key)}
              aria-disabled={item.quantity <= 1}
              aria-label={`Decrease quantity of ${item.name}`}
              className={stepper}
            >
              <Minus aria-hidden="true" size={16} />
            </button>
            <span className="mono min-w-9 text-center text-[15px]" aria-live="polite" aria-atomic="true">
              <span className="sr-only">Quantity of {item.name}: </span>
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => increaseQuantity(key)}
              aria-disabled={atMax}
              aria-label={`Increase quantity of ${item.name}`}
              className={stepper}
            >
              <Plus aria-hidden="true" size={16} />
            </button>
          </div>

          {/* Price multiplied by quantity */}
          {atMax && <span className="mono order-last w-full text-[13px] text-dim sm:order-none sm:w-auto">Max in stock</span>}
          <Currency className="ml-auto text-lg" value={Number(item.price) * item.quantity} />
        </div>
      </div>
    </li>
  );
};
