import { Category, Color, Product, Size } from "@/types";

// Everything here is derived from the store's real data. Nothing is invented.

export interface CategoryGroup {
  category: Category;
  items: Product[];
  count: number;
}

export const groupByCategory = (categories: Category[], products: Product[]): CategoryGroup[] =>
  categories.map((category) => {
    const items = products.filter((product) => product.category?.id === category.id);
    return { category, items, count: items.length };
  });

export const priceRange = (products: Product[]) => {
  const prices = products.map((product) => Number(product.price)).filter((value) => Number.isFinite(value));
  if (!prices.length) return null;
  return { min: Math.min(...prices), max: Math.max(...prices) };
};

export const uniqueColors = (products: Product[]): Color[] => {
  const seen = new Map<string, Color>();
  products.forEach((product) => {
    const color = product.color;
    if (color?.name && !seen.has(color.name.toLowerCase())) seen.set(color.name.toLowerCase(), color);
  });
  return [...seen.values()];
};

export const uniqueSizes = (products: Product[]): Size[] => {
  const seen = new Map<string, Size>();
  products.forEach((product) => {
    const size = product.size;
    if (size?.name && !seen.has(size.name.toLowerCase())) seen.set(size.name.toLowerCase(), size);
  });
  return [...seen.values()];
};

export const withImage = (products: Product[]) => products.filter((product) => product.images?.[0]?.url);

export const pad2 = (value: number) => String(value).padStart(2, "0");

/** "Tops, Bags and Hats" style joiner for real names. */
export const joinNames = (names: string[]) => {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};
