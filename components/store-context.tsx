"use client";

import { createContext, useContext } from "react";
import type { StoreInfo } from "@/lib/store";

const StoreContext = createContext<StoreInfo | null>(null);

export const StoreProvider = ({ store, children }: { store: StoreInfo; children: React.ReactNode }) => (
  <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
);

export const useStore = () => {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside a store page");
  return store;
};

// Prefixes a store-relative path ("/products") with the current store's slug.
export const useStoreHref = () => {
  const store = useContext(StoreContext);
  return (path: string) => (store && path.startsWith("/") ? `/${store.slug}${path === "/" ? "" : path}` : path);
};
