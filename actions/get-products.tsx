import { Product } from "@/types";
import queryString from "query-string";
import { storeApi } from "@/lib/store";

const PATH = "/products";

interface Query {
  categoryId?: string;
  colorId?: string;
  sizeId?: string;
  isFeatured?: boolean;
}

export const getProducts = async (storeId: string, { categoryId, colorId, isFeatured, sizeId }: Query = {}): Promise<Product[]> => {
  const newUrl = queryString.stringifyUrl({
    url: `${storeApi(storeId)}${PATH}`,
    query: {
      colorId,
      sizeId,
      categoryId,
      isFeatured
    }
  })

  try {
    const productsRes = await fetch(newUrl);
    if (!productsRes.ok) return [];
    const body = await productsRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_PRODUCTS]', error);
    return [];
  }
}
