import { Product } from "@/types";
import { storeApi } from "@/lib/store";

const PATH = "/products";

export const getProduct = async (storeId: string, productId: string): Promise<Product | null> => {
  const url = `${storeApi(storeId)}${PATH}/${productId}`;

  try {
    const productsRes = await fetch(url);
    if (!productsRes.ok) return null;
    const body = await productsRes.json();
    return body.data ?? null;
  } catch (error) {
    console.error('[GET_PRODUCT]', error);
    return null;
  }
}