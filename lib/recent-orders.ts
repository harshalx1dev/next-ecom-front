// Order ids placed from this device, newest first, kept per store so a buyer can find them again.
const key = (storeId: string) => `recent-orders:${storeId}`;

export const readOrderIds = (storeId: string): string[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key(storeId)) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
};

export const rememberOrderId = (storeId: string, orderId: string) => {
  try {
    const ids = [orderId, ...readOrderIds(storeId).filter((id) => id !== orderId)].slice(0, 10);
    localStorage.setItem(key(storeId), JSON.stringify(ids));
  } catch {
    // storage unavailable: the buyer still has the id on screen
  }
};
