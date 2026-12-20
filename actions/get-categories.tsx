import { Category } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/categories`;

export const getCategories = async (): Promise<Category[]> => {
  try {
    const categoriesRes = await fetch(URL);
    if (!categoriesRes.ok) return [];
    const body = await categoriesRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_CATEGORIES]', error);
    return [];
  }
}