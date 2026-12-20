import { Billboard } from "@/types";
import { storeApi } from "@/lib/store";

const PATH = "/billboards";

export const getBillboard = async (storeId: string, id: string): Promise<Billboard> => {
  const billboardRes = await fetch(`${storeApi(storeId)}${PATH}/${id}`);
  const body = await billboardRes.json();
  return body.data;
}