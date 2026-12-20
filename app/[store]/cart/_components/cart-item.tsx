"use client";

import { Currency } from "@/components/ui/currency";
import { IconButton } from "@/components/ui/icon-button";
import useCart, { CartItem as CartLine, lineKey } from "@/hooks/use-cart";
import type { CSSProperties } from "react";
import { X, Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "@/components/store-link";

interface CartItemProps {
  item: CartLine;
}

const stepper =
  "grid size-11 cursor-pointer place-items-center text-ink transition-colors duration-300 hover:bg-raised disabled:cursor-not-allowed disabled:opacity-40";

export const CartItem = ({ item }: CartItemProps) => {
  const { removeItem, increaseQuantity, decreaseQuantity } = useCart();
  const image = item.images?.[0]?.url;
  const key = lineKey(item);
  const atMax = item.maxStock !== undefined && item.quantity >= item.maxStock;

  return (
    <li className="flex gap-4 border-b border-line py-6 sm:gap-6">
      <div className="plinth shrink-0" style={{ "--glow": item.color?.value } as CSSProperties}>
        <div className="relative size-24 overflow-hidden rounded-xl border border-line bg-surface sm:size-36">
          {image && (
            <Image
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
                className="rounded-sm transition-colors duration-200 hover:text-mint"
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
            onClick={() => removeItem(key)}
            icon={<X aria-hidden="true" size={18} />}
            className="-mr-2 -mt-2 border-transparent bg-transparent"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          {/* Quantity controls */}
          <div
            className="inline-flex items-center overflow-hidden rounded-xl border border-line bg-surface"
            role="group"
            aria-label={`Quantity for ${item.name}`}
          >
            <button
              type="button"
              onClick={() => decreaseQuantity(key)}
              disabled={item.quantity <= 1}
              aria-label={`Decrease quantity of ${item.name}`}
              className={stepper}
            >
              <Minus aria-hidden="true" size={16} />
            </button>
            <span className="mono min-w-9 text-center text-[15px]" aria-live="polite">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => increaseQuantity(key)}
              disabled={atMax}
              aria-label={`Increase quantity of ${item.name}`}
              className={stepper}
            >
              <Plus aria-hidden="true" size={16} />
            </button>
          </div>

          {/* Price multiplied by quantity */}
          {atMax && <span className="mono text-[13px] text-dim">Max in stock</span>}
          <Currency className="text-lg" value={Number(item.price) * item.quantity} />
        </div>
      </div>
    </li>
  );
};
