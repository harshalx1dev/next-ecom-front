import { Color } from "@/types";
import { storeApi } from "@/lib/store";

const PATH = "/colors";

export const getColors = async (storeId: string): Promise<Color[]> => {
  try {
    const colorsRes = await fetch(`${storeApi(storeId)}${PATH}`);
    if (!colorsRes.ok) return [];
    const body = await colorsRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_COLORS]', error);
    return [];
  }
}
