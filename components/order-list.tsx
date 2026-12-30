"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Currency } from "@/components/ui/currency";
import { ButtonLink } from "@/components/ui/custom-button";
import { CalendarDays, MapPin, Phone, ShoppingBag } from "lucide-react";
import { Order, OrderItem } from "@/types";
import { SafeImage } from "@/components/ui/safe-image";

const OrderList = ({ orders }: { orders: Order[] }) => {
  const calculateOrderTotal = (products: OrderItem[]) => {
    return products.reduce(
      (total, { product, quantity }) => total + (Number(product.price) * Number(quantity)),
      0
    );
  };

  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line px-6 py-16 text-center">
        <ShoppingBag aria-hidden="true" size={30} strokeWidth={1.5} className="text-dim" />
        <h2 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-ink">
          No orders found
        </h2>
        <p className="mt-2 max-w-md text-ink-2">
          You don&apos;t have any orders yet. When you place orders,
          they will appear here.
        </p>
        <ButtonLink href="/products" size="sm" className="mt-6" arrow>
          Start shopping
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <Card key={order.id} className="gap-0 overflow-hidden py-0">
          <CardHeader className="block border-b border-line bg-raised p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2 className="mono min-w-0 break-all text-sm font-medium leading-snug">
                Order {order.id}
              </h2>
              <Badge variant={order.isPaid ? "paid" : "pending"}>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                {order.isPaid ? "Paid" : "Unpaid"}
              </Badge>
            </div>

            {/* Order info */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-2">
              <div className="flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="size-4" />
                <span className="mono">
                  {new Date(order.createdAt).toISOString().split("T")[0]}
                </span>
              </div>
              {order.phone && (
                <div className="flex items-center gap-2">
                  <Phone aria-hidden="true" className="size-4" />
                  <span className="mono">{order.phone}</span>
                </div>
              )}
              {order.address && (
                <div className="flex items-center gap-2">
                  <MapPin aria-hidden="true" className="size-4" />
                  <span className="max-w-xs truncate">{order.address}</span>
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6">
            <h3 className="mb-4 font-semibold text-ink">
              Products ({order.orderItems.length})
            </h3>

            <ul className="divide-y divide-line">
              {order.orderItems.map(({ product, quantity, variant }, index) => (
                <li key={index} className="flex items-center gap-4 py-4 first:pt-0">
                  {product.images?.[0]?.url ? (
                    <SafeImage
                      width={72}
                      height={72}
                      src={product.images[0].url}
                      alt={product.name}
                      className="size-[72px] shrink-0 rounded-xl bg-raised object-cover"
                    />
                  ) : (
                    <div aria-hidden="true" className="size-[72px] shrink-0 rounded-xl bg-raised" />
                  )}

                  <div className="min-w-0 flex-1">
                    <h4 className="line-clamp-2 break-words font-semibold text-ink">
                      {product.name}
                    </h4>
                    <p className="text-sm text-dim">
                      {product.category?.name}
                    </p>
                    <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-0.5 text-sm text-ink-2">
                      <span>Size: {variant?.size.name ?? product.size?.name}</span>
                      <span>Color: {variant?.color.name ?? product.color?.name}</span>
                      <span>Quantity: <span className="mono">{quantity}</span></span>
                    </p>
                  </div>

                  <Currency className="shrink-0 text-lg" value={product.price} />
                </li>
              ))}
            </ul>

            {/* Order total */}
            <div className="mt-2 flex items-baseline justify-end gap-4 border-t border-line pt-5">
              <p className="text-ink-2">Order total</p>
              <Currency className="text-2xl font-semibold" value={calculateOrderTotal(order.orderItems)} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default OrderList;
