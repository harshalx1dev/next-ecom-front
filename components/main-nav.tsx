"use client";

import { cn } from "@/lib/utils";
import { Category } from "@/types";
import Link from "@/components/store-link";
import { usePathname } from "next/navigation";
import { useStoreHref } from "@/components/store-context";
import { useCallback, useLayoutEffect, useRef, useState } from "react";

interface MainNavProps {
  data: Category[];
}

// Links with one 16px line that slides to whichever link is active.
export const MainNav = ({ data }: MainNavProps) => {
  const pathname = usePathname();
  const toHref = useStoreHref();
  const routes = [
    { href: "/products", label: "Shop", active: pathname === toHref("/products") },
    ...(data ?? []).map((route) => ({
      href: `/categories/${route.id}`,
      label: route.name,
      active: pathname === toHref(`/categories/${route.id}`),
    })),
  ];

  const wrap = useRef<HTMLElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  const place = useCallback(() => {
    const line = indicator.current;
    const active = wrap.current?.querySelector<HTMLElement>("[aria-current='page']");
    if (!line) return;
    if (!active) {
      line.style.opacity = "0";
      return;
    }
    line.style.opacity = "1";
    line.style.transform = `translateX(${active.offsetLeft + active.offsetWidth / 2 - 8}px)`;
  }, []);

  useLayoutEffect(() => {
    place();
    const frame = requestAnimationFrame(() => setReady(true));
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [place, pathname, data]);

  return (
    <nav ref={wrap} aria-label="Main" className="relative flex items-center gap-1">
      {routes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          aria-current={route.active ? "page" : undefined}
          className={cn(
            "rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors duration-300 hover:text-ink",
            route.active ? "text-ink" : "text-ink-2"
          )}
        >
          {route.label}
        </Link>
      ))}
      <span ref={indicator} aria-hidden="true" data-ready={ready} className="nav-indicator" />
    </nav>
  );
};
