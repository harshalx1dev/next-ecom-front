"use client";

import NextLink from "next/link";
import { ComponentProps } from "react";
import { useStoreHref } from "@/components/store-context";

// Drop-in replacement for next/link inside a store: "/products" becomes "/{slug}/products".
export const StoreLink = ({ href, ...props }: ComponentProps<typeof NextLink>) => {
  const toHref = useStoreHref();
  return <NextLink href={typeof href === "string" ? toHref(href) : href} {...props} />;
};

export default StoreLink;
