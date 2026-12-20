import { Size } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/sizes`;

export const getSizes = async (categoryId: string): Promise<Size[]> => {
  try {
    const sizesRes = await fetch(URL + (categoryId ? `?categoryId=${categoryId}` : ''));
    if (!sizesRes.ok) return [];
    const body = await sizesRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_SIZES]', error);
    return [];
  }
}
