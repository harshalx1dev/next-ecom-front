import { Category } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/categories`;

export const getCategory = async (categoryId: string): Promise<Category | null> => {
  try {
    const categoryRes = await fetch(`${URL}/${categoryId}`);
    if (!categoryRes.ok) return null;
    const body = await categoryRes.json();
    return body.data ?? null;
  } catch (error) {
    console.error('[GET_CATEGORY]', error);
    return null;
  }
}
