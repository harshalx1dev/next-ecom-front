"use client";

import { useSearchParams } from "next/navigation";
import Link from "@/components/store-link";
import { useEffect } from "react";
import toast from "react-hot-toast";
import useCart from "@/hooks/use-cart";
import { useStore } from "@/components/store-context";
import { rememberOrderId } from "@/lib/recent-orders";

// Handles the return from Stripe: ?success=1 clears the cart, ?canceled=1 leaves it as it was.
export const CheckoutStatus = () => {
  const searchParams = useSearchParams();
  const removeAll = useCart((state) => state.removeAll);
  const success = Boolean(searchParams.get("success"));
  const orderId = searchParams.get("order");
  const canceled = Boolean(searchParams.get("canceled"));
  const store = useStore();

  useEffect(() => {
    if (success) {
      toast.success("Payment Completed!");
      removeAll();
      if (orderId) rememberOrderId(store.id, orderId);
    }

    if (canceled) {
      toast("Checkout canceled. Your cart is saved.", { id: "checkout-canceled" });
    }
  }, [success, canceled, removeAll, orderId, store.id]);

  if (!success) return null;

  return (
    <p className="mt-6 rounded-card border border-mint/40 bg-mint/10 px-5 py-4 text-ink" role="status">
      Payment completed. Your order is in{" "}
      <Link href={orderId ? `/orders?id=${orderId}` : "/orders"} className="font-semibold underline decoration-mint underline-offset-4">
        order page
      </Link>
      , where it shows as Paid once Stripe confirms. Keep your order ID: {orderId ?? "see your confirmation"}.
    </p>
  );
};
