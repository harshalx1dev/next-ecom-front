import { Order } from "@/types";

import { storeApi } from "@/lib/store";

// Public lookup: the order id is the only key, and phone and address are not returned.
export const getOrder = async (storeId: string, id: string): Promise<Order | null> => {
  const res = await fetch(`${storeApi(storeId)}/orders/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (!res.ok) return null;
  const body = await res.json();
  return body.data ?? null;
};
