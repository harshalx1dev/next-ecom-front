"use client";

import { CustomButton } from "@/components/ui/custom-button";
import { Currency } from "@/components/ui/currency";
import useCart from "@/hooks/use-cart";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { storeApi } from "@/lib/store";
import { useStore } from "@/components/store-context";

export const Summary = () => {
  const store = useStore();
  const items = useCart((state) => state.items);
  const [isLoading, setIsLoading] = useState(false);

  // calculate total based on quantity
  const grandTotal = items.reduce((sum, item) => {
    return sum + Number(item.price) * item.quantity;
  }, 0);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const onCheckout = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${storeApi(store.id)}/checkout`,
        {
          items: items.map((item) => ({
            productId: item.id,
            ...(item.variantId && { variantId: item.variantId }),
            quantity: item.quantity,
          })),
        }
      );

      window.location.href = response.data.url;
    } catch (error) {
      console.error(error);
      // 400 (bad item) and 409 (not enough stock) carry a message the shopper can act on.
      const message = axios.isAxiosError(error) ? error.response?.data?.message : undefined;
      toast.error(typeof message === "string" && message ? message : "Checkout failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-12 rounded-card border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5 lg:mt-0">
      <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink">Order summary</h2>

      <dl className="mt-6 space-y-4">
        <div className="flex items-center justify-between text-ink-2">
          <dt>Subtotal, {itemCount === 1 ? "1 item" : `${itemCount} items`}</dt>
          <dd>
            <Currency value={grandTotal} />
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-4">
          <dt className="text-lg font-semibold text-ink">Order total</dt>
          <dd>
            <Currency className="text-2xl font-semibold" value={grandTotal} />
          </dd>
        </div>
      </dl>

      <CustomButton
        onClick={onCheckout}
        className="mt-8 w-full"
        disabled={items.length === 0 || isLoading}
        arrow={!isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 aria-hidden="true" size={18} className="animate-spin" />
            Redirecting to checkout
          </>
        ) : (
          "Checkout"
        )}
      </CustomButton>

      <p className="mt-4 text-sm text-dim">Billing address and phone number are collected at checkout.</p>
      <p className="mono mt-2 text-[13px] text-dim">Saved on this device.</p>
    </div>
  );
};
