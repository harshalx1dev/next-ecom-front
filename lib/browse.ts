import type { Product } from "@/types";

// Server-side helpers for the sort, search and pagination on catalog pages.
// There is no server search, so catalogs are fetched once and shaped here.

export const PAGE_SIZE = 24;

export const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "name", label: "Name, A to Z" },
] as const;

export type SortKey = (typeof SORTS)[number]["value"];

export type RawSearchParams = Record<string, string | string[] | undefined>;

export const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export const parseSort = (value: string | string[] | undefined): SortKey => {
  const raw = first(value);
  return SORTS.some((option) => option.value === raw) ? (raw as SortKey) : "newest";
};

const time = (product: Product) => {
  const value = product.createdAt ? Date.parse(product.createdAt) : NaN;
  return Number.isFinite(value) ? value : 0;
};

export const sortProducts = (products: Product[], sort: SortKey): Product[] => {
  const list = [...products];
  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => Number(a.price) - Number(b.price));
    case "price-desc":
      return list.sort((a, b) => Number(b.price) - Number(a.price));
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
    default:
      return list.sort((a, b) => time(b) - time(a));
  }
};

/** Case-insensitive match on product name and category name. Every word must match one of them. */
export const searchProducts = (products: Product[], query: string): Product[] => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products.filter((product) => {
    const haystack = `${product.name} ${product.category?.name ?? ""}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
};

export interface Page<T> {
  items: T[];
  page: number;
  pageCount: number;
  total: number;
  /** 1-based, inclusive. Both 0 when there are no items. */
  from: number;
  to: number;
}

export const paginate = <T,>(all: T[], rawPage: string | string[] | undefined, pageSize = PAGE_SIZE): Page<T> => {
  const total = all.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const parsed = Number.parseInt(first(rawPage) ?? "1", 10);
  const page = Math.min(Math.max(Number.isFinite(parsed) ? parsed : 1, 1), pageCount);
  const start = (page - 1) * pageSize;
  const items = all.slice(start, start + pageSize);
  return { items, page, pageCount, total, from: items.length ? start + 1 : 0, to: start + items.length };
};

/** Query params worth carrying between sort, filter and page links. Empty values are dropped. */
export const keepParams = (params: RawSearchParams, keys: string[]): Record<string, string> => {
  const kept: Record<string, string> = {};
  for (const key of keys) {
    const value = first(params[key])?.trim();
    if (value) kept[key] = value;
  }
  return kept;
};

export const hrefWith = (path: string, params: Record<string, string | undefined>) => {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) if (value) query.set(key, value);
  const text = query.toString();
  return text ? `${path}?${text}` : path;
};
