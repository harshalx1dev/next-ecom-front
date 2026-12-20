import { Order } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/orders`;

// Public lookup: the order id is the only key, and phone and address are not returned.
export const getOrder = async (id: string): Promise<Order | null> => {
  const res = await fetch(`${URL}/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (!res.ok) return null;
  const body = await res.json();
  return body.data ?? null;
};
