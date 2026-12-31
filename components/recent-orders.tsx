"use client";

import { useEffect, useState } from "react";
import Link from "@/components/store-link";
import { useStore } from "@/components/store-context";
import { readOrderIds } from "@/lib/recent-orders";

export const RecentOrders = () => {
  const store = useStore();
  const [ids, setIds] = useState<string[]>([]);

  // Read after mount: the server has no access to this device's storage.
  useEffect(() => setIds(readOrderIds(store.id)), [store.id]);

  if (!ids.length) return null;

  return (
    <section className="mt-10 max-w-xl" aria-labelledby="recent-orders">
      <h2 id="recent-orders" className="font-semibold text-ink">
        Ordered from this device
      </h2>
      <ul className="mt-3 divide-y divide-line rounded-card border border-line">
        {ids.map((id) => (
          <li key={id}>
            <Link href={`/orders?id=${id}`} className="mono block break-all px-4 py-3 text-sm text-ink-2 hover:text-ink">
              {id}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
