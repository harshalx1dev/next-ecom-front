import { Category } from "@/types";
import { storeApi } from "@/lib/store";

const PATH = "/categories";

export const getCategories = async (storeId: string): Promise<Category[]> => {
  try {
    const categoriesRes = await fetch(`${storeApi(storeId)}${PATH}`);
    if (!categoriesRes.ok) return [];
    const body = await categoriesRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_CATEGORIES]', error);
    return [];
  }
}