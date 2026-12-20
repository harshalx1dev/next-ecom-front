import { Billboard } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/billboards`;

export const getBillboards = async (): Promise<Billboard[]> => {
  try {
    const billboardsRes = await fetch(URL);
    if (!billboardsRes.ok) return [];
    const body = await billboardsRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_BILLBOARDS]', error);
    return [];
  }
}