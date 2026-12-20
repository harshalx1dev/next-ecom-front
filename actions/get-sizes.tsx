import { Size } from "@/types";
import { storeApi } from "@/lib/store";

const PATH = "/sizes";

export const getSizes = async (storeId: string, categoryId: string): Promise<Size[]> => {
  try {
    const sizesRes = await fetch(`${storeApi(storeId)}${PATH}` + (categoryId ? `?categoryId=${categoryId}` : ''));
    if (!sizesRes.ok) return [];
    const body = await sizesRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_SIZES]', error);
    return [];
  }
}
