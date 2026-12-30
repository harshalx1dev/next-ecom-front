"use client";

import { useEffect, useState } from "react";
import { EmptyCase } from "@/components/empty-case";
import { ProductGrid } from "@/components/product-grid";
import { ButtonLink } from "@/components/ui/custom-button";
import useCart, { lineKey } from "@/hooks/use-cart";
import { Product } from "@/types";
import { CartItem } from "./cart-item";
import { CheckoutStatus } from "./checkout-status";
import { Summary } from "./summary";

export const CartView = ({ featured }: { featured: Product[] }) => {
  const [isMounted, setIsMounted] = useState(false);
  const items = useCart((state) => state.items);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="pb-10 pt-12 sm:pt-16">
      <h1 tabIndex={-1} className="h-section">
        <span>Your cart</span>
        {isMounted && (
          <span className="mono !text-[0.34em] !tracking-normal !leading-normal">
            {count} {count === 1 ? "item" : "items"}
          </span>
        )}
      </h1>

      <CheckoutStatus />

      {isMounted && items.length === 0 && (
        <div className="mt-12">
          <div className="flex flex-col items-center rounded-card border border-dashed border-line px-6 py-14 text-center">
            <EmptyCase className="w-28 overflow-visible sm:w-36" />
            <p className="mt-6 font-display text-2xl font-bold tracking-tight text-ink">Your cart is empty</p>
            <p className="mt-1 text-ink-2">Items you add will show up here.</p>
            <ButtonLink href="/products" size="sm" className="mt-6" arrow>
              Continue shopping
            </ButtonLink>
          </div>
          {featured.length > 0 && (
            <section aria-label="Featured picks" className="mt-16">
              <h2 className="h-section !text-[clamp(1.6rem,3vw,2.4rem)]">
                <span>Featured picks</span>
              </h2>
              <div className="mt-8">
                <ProductGrid items={featured} />
              </div>
            </section>
          )}
        </div>
      )}

      {isMounted && items.length > 0 && (
        <div className="mt-10 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-14">
          <div className="lg:col-span-7">
            <ul className="border-t border-line">
              {items.map((item) => (
                <CartItem key={lineKey(item)} item={item} />
              ))}
            </ul>
          </div>
          <Summary />
        </div>
      )}
    </div>
  );
};
