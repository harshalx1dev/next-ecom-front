import { notFound } from "next/navigation";
import { cache } from "react";

// NEXT_PUBLIC_API_URL used to be {server}/api/{storeId}; only the server origin is needed now.
export const API_ORIGIN = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/api\/[^/]+\/?$/, "").replace(/\/$/, "");

export const storeApi = (storeId: string) => `${API_ORIGIN}/api/${storeId}`;

export interface StoreInfo {
  id: string;
  name: string;
  slug: string;
}

export interface PublicStore extends StoreInfo {
  billboards: { imageUrl: string }[];
  _count: { products: number; categories: number };
}

export const getStoreBySlug = cache(async (slug: string): Promise<StoreInfo | null> => {
  try {
    const res = await fetch(`${API_ORIGIN}/api/public/stores/${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (!res.ok) return null;
    const body = await res.json();
    return body.data ?? null;
  } catch (error) {
    console.error("[GET_STORE]", error);
    return null;
  }
});

export const getPublicStores = async (): Promise<PublicStore[]> => {
  try {
    const res = await fetch(`${API_ORIGIN}/api/public/stores`, { cache: "no-store" });
    if (!res.ok) return [];
    const body = await res.json();
    return body.data ?? [];
  } catch (error) {
    console.error("[GET_STORES]", error);
    return [];
  }
};

export const requireStore = async (slug: string): Promise<StoreInfo> => {
  const store = await getStoreBySlug(slug);
  if (!store) notFound();
  return store;
};
