import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

/** True only when the product tracks stock through variants and none is left. Untracked stock counts as available. */
export const isOutOfStock = (product: Product) => {
  const variants = product.variants ?? [];
  return variants.length > 0 && variants.reduce((sum, variant) => sum + (variant.stock || 0), 0) <= 0;
};

export const productDescription = (product: Product) => {
  const price = Number.isFinite(Number(product.price)) ? ` Price ${formatPrice(product.price)}.` : "";
  const category = product.category?.name ? ` in ${product.category.name}` : "";
  return `${product.name}${category}.${price}`;
};

export const productJsonLd = (storeSlug: string, product: Product) => {
  const images = (product.images ?? []).map((image) => image.url).filter(Boolean);
  const price = Number(product.price);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: productDescription(product),
    ...(images.length ? { image: images } : {}),
    ...(product.category?.name ? { category: product.category.name } : {}),
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/${storeSlug}/products/${product.id}`,
      ...(Number.isFinite(price) ? { price: price.toFixed(2) } : {}),
      priceCurrency: "USD",
      availability: isOutOfStock(product) ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
  };
};
