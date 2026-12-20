import type { MetadataRoute } from "next";
import { getCategories } from "@/actions/get-categories";
import { getProducts } from "@/actions/get-products";
import { SITE_URL } from "@/lib/site";
import { getPublicStores } from "@/lib/store";

// Reads the live catalog, so it is built per request instead of at build time.
export const dynamic = "force-dynamic";

const MAX_URLS = 5000;
const MAX_STORES = 50;

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const entries: MetadataRoute.Sitemap = [{ url: SITE_URL, changeFrequency: "daily", priority: 1 }];

  try {
    const stores = (await getPublicStores()).slice(0, MAX_STORES);
    const perStore = await Promise.all(
      stores.map(async (store): Promise<MetadataRoute.Sitemap> => {
        try {
          const [categories, products] = await Promise.all([getCategories(store.id), getProducts(store.id)]);
          const base = `${SITE_URL}/${store.slug}`;
          return [
            { url: base, changeFrequency: "daily", priority: 0.9 },
            { url: `${base}/products`, changeFrequency: "daily", priority: 0.8 },
            ...categories.map((category) => ({
              url: `${base}/categories/${category.id}`,
              changeFrequency: "weekly" as const,
              priority: 0.7,
            })),
            ...products.map((product) => ({
              url: `${base}/products/${product.id}`,
              changeFrequency: "weekly" as const,
              priority: 0.6,
            })),
          ];
        } catch (error) {
          console.error("[SITEMAP_STORE]", store.slug, error);
          return [{ url: `${SITE_URL}/${store.slug}`, changeFrequency: "daily", priority: 0.9 }];
        }
      })
    );
    for (const list of perStore) entries.push(...list);
  } catch (error) {
    console.error("[SITEMAP]", error);
  }

  return entries.slice(0, MAX_URLS);
};

export default sitemap;
