import { Billboard } from "@/types";
import { storeApi } from "@/lib/store";

const PATH = "/billboards";

export const getBillboards = async (storeId: string): Promise<Billboard[]> => {
  try {
    const billboardsRes = await fetch(`${storeApi(storeId)}${PATH}`);
    if (!billboardsRes.ok) return [];
    const body = await billboardsRes.json();
    return body.data ?? [];
  } catch (error) {
    console.error('[GET_BILLBOARDS]', error);
    return [];
  }
}