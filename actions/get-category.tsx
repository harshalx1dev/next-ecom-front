import { Category } from "@/types";
import { storeApi } from "@/lib/store";

const PATH = "/categories";

export const getCategory = async (storeId: string, categoryId: string): Promise<Category | null> => {
  try {
    const categoryRes = await fetch(`${storeApi(storeId)}${PATH}/${categoryId}`);
    if (!categoryRes.ok) return null;
    const body = await categoryRes.json();
    return body.data ?? null;
  } catch (error) {
    console.error('[GET_CATEGORY]', error);
    return null;
  }
}
