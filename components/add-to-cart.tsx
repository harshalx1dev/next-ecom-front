"use client";

import { Check, ShoppingBag } from "lucide-react";
import { MouseEventHandler, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useStoreHref } from "@/components/store-context";
import useCart from "@/hooks/use-cart";
import { flyToBag } from "@/lib/fly";
import { cn } from "@/lib/utils";
import { Product, ProductVariant } from "@/types";
import { buttonStyles } from "./ui/custom-button";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
  /**
   * The size and colour picked on the product page. A product with variants and no
   * choice sends the shopper to its page instead of adding blindly.
   */
  chosen?: ProductVariant;
  /** Overrides the default, which is: every variant out of stock. */
  soldOut?: boolean;
  /** "solid" is the mint primary button; "overlay" sits on top of a product image. */
  variant?: "solid" | "overlay";
  size?: "md" | "sm";
  className?: string;
  /** Selector for the element the thumbnail should fly from, if it is on screen. */
  flyFrom?: string;
  label?: string;
}

export const AddToCartButton = ({
  product,
  quantity = 1,
  chosen,
  soldOut,
  variant = "solid",
  size = "md",
  className,
  flyFrom,
  label = "Add to cart",
}: AddToCartButtonProps) => {
  const addItem = useCart((state) => state.addItem);
  const router = useRouter();
  const toHref = useStoreHref();
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const hasVariants = (product.variants?.length ?? 0) > 0;
  const isSoldOut = soldOut ?? (hasVariants && product.variants!.every((item) => item.stock <= 0));
  const needsChoice = hasVariants && !chosen && !isSoldOut;

  const onClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isSoldOut) return;
    if (needsChoice) {
      router.push(toHref(`/products/${product.id}`));
      return;
    }
    addItem(product, quantity, chosen);

    const button = event.currentTarget;
    const named = flyFrom ? document.querySelector(flyFrom) : null;
    const origin = named ?? button.closest("[data-fly-origin]") ?? button;
    flyToBag(origin, product.images?.[0]?.url);

    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isSoldOut}
      aria-label={
        variant === "overlay"
          ? isSoldOut
            ? `${product.name} is sold out`
            : needsChoice
              ? `Choose options for ${product.name}`
              : `Add ${product.name} to cart`
          : undefined
      }
      className={cn(
        variant === "solid"
          ? buttonStyles({ variant: "primary", size })
          : "flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-line bg-surface text-[15px] font-semibold text-ink shadow-[var(--lift)] transition-[transform,background-color,color,border-color] duration-300 ease-out-expo hover:border-mint hover:bg-mint hover:text-on-mint active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-line disabled:hover:bg-surface disabled:hover:text-ink",
        className
      )}
    >
      <span className="relative grid size-[18px] place-items-center" aria-hidden="true">
        <ShoppingBag
          size={18}
          strokeWidth={1.9}
          className={cn("absolute transition-[opacity,transform] duration-300", done && "scale-50 opacity-0")}
        />
        <Check
          size={18}
          strokeWidth={2.4}
          className={cn("absolute transition-[opacity,transform] duration-300", done ? "opacity-100" : "scale-50 opacity-0")}
        />
      </span>
      <span aria-live="polite">{isSoldOut ? "Sold out" : needsChoice ? "Choose options" : done ? "Added" : label}</span>
    </button>
  );
};
