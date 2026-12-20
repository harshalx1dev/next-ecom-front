import { Color } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/colors`;

export const getColors = async (): Promise<Color[]> => {
  try {
    const colorsRes = await fetch(URL);
    if (!colorsRes.ok) return [];
    const body = await colorsRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_COLORS]', error);
    return [];
  }
}
