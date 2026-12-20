"use client";

import { Package, Search, ShoppingBag } from "lucide-react";
import Link from "@/components/store-link";
import { useEffect, useState } from "react";
import useCart from "@/hooks/use-cart";
import { ThemeToggle } from "./theme-toggle";

const iconLink =
  "relative grid size-11 place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-raised";

export const NavbarActions = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const items = useCart((state) => state.items);

  // The cart is persisted in localStorage, so the count only exists after mount.
  const count = isMounted ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <div className="ml-auto flex items-center gap-0.5 xl:ml-0">
      <Link href="/search" aria-label="Search" className={`${iconLink} hidden sm:grid xl:hidden`}>
        <Search aria-hidden="true" size={21} strokeWidth={1.7} />
      </Link>
      <ThemeToggle className="hidden sm:grid" />
      <Link href="/orders" aria-label="Orders" className={iconLink}>
        <Package aria-hidden="true" size={21} strokeWidth={1.7} />
      </Link>
      <Link
        href="/cart"
        data-bag-target
        aria-label={count === 1 ? "Cart, 1 item" : `Cart, ${count} items`}
        className={iconLink}
      >
        <ShoppingBag aria-hidden="true" size={21} strokeWidth={1.7} />
        {count > 0 && (
          <span
            key={count}
            aria-hidden="true"
            className="tick mono absolute right-0 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-mint px-[5px] text-[11px] font-semibold text-on-mint"
          >
            {count}
          </span>
        )}
      </Link>
    </div>
  );
};
