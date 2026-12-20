import { Product } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/products`;

export const getProduct = async (productId: string): Promise<Product | null> => {
  const url = `${URL}/${productId}`;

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