"use client";

import { useEffect, useState } from "react";
import { getProduct } from "@/actions/get-product";
import { Product } from "@/types";
import { ProductRail } from "./product-rail";
import { useStore } from "@/components/store-context";

const KEY = "recently-viewed";
const MAX = 8;

const readIds = (): string[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
};

// Remembers product ids on this device (localStorage) and shows the others, fetched fresh.
export const RecentlyViewed = ({ currentId }: { currentId: string }) => {
  const store = useStore();
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const previous = readIds().filter((id) => id !== currentId);
    try {
      localStorage.setItem(KEY, JSON.stringify([currentId, ...previous].slice(0, MAX)));
    } catch {
      // storage unavailable: the row just stays empty
    }

    let cancelled = false;
    Promise.all(previous.slice(0, 6).map((id) => getProduct(store.id, id))).then((found) => {
      if (!cancelled) setItems(found.filter((product): product is Product => Boolean(product)));
    });
    return () => {
      cancelled = true;
    };
  }, [currentId, store.id]);

  return <ProductRail title="Recently viewed" items={items} />;
};
