"use client";

import { usePathname } from "next/navigation";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import Link from "@/components/store-link";
import { useStoreHref } from "@/components/store-context";
import { cn } from "@/lib/utils";
import { Category } from "@/types";
import { ArrowUpRight, Menu } from "lucide-react";
import { useState } from "react";
import { SearchForm } from "./search-form";
import { ThemeSegmented } from "./theme-toggle";

interface MobileNavbarProps {
  data: Category[]
}

// A bottom sheet, so every link sits within thumb reach.
const MobileNavbar = ({ data }: MobileNavbarProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toHref = useStoreHref();
  const routes = [
    { href: "/products", label: "Shop all", active: pathname === toHref("/products") },
    ...(data ?? []).map(route => ({
      href: `/categories/${route.id}`,
      label: route.name,
      active: pathname === toHref(`/categories/${route.id}`),
    })),
  ];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-raised"
      >
        <Menu aria-hidden="true" size={24} strokeWidth={1.7} />
      </SheetTrigger>
      <SheetContent
        side="bottom"
        // Focus the sheet, not the search field, so opening the menu does not raise the keyboard.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        className="max-h-[88dvh] gap-0 overflow-y-auto rounded-t-3xl border-line bg-surface px-gutter pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6"
      >
        <SheetTitle className="font-display text-sm font-medium text-dim">Menu</SheetTitle>
        <SheetDescription className="sr-only">Search, browse categories, orders and the cart</SheetDescription>
        <SearchForm className="mt-4" onNavigate={() => setOpen(false)} />
        <nav aria-label="Categories" className="mt-3 flex flex-col">
          {routes.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center justify-between border-b border-line-faint font-display text-2xl font-bold tracking-tight transition-colors duration-300",
                  link.active ? "text-mint" : "text-ink"
                )}
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" size={20} className="text-dim" />
              </Link>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-5 flex items-center justify-between gap-3">
          <SheetClose asChild>
            <Link href="/orders" className="flex min-h-11 items-center text-[15px] font-medium text-ink-2">
              Orders
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/cart" className="flex min-h-11 items-center text-[15px] font-medium text-ink-2">
              Cart
            </Link>
          </SheetClose>
          <ThemeSegmented iconOnly />
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileNavbar;
