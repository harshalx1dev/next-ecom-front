"use client";

import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import queryString from "query-string";
import { Pagination } from "@/components/pagination";
import { ProductGrid } from "@/components/product-grid";
import { SortControl } from "@/components/sort-control";
import { useStoreHref } from "@/components/store-context";
import { type Page, type SortKey, keepParams } from "@/lib/browse";
import { ButtonLink } from "@/components/ui/custom-button";
import { NoResults } from "@/components/ui/no-results";
import { cn } from "@/lib/utils";
import { Color, Product, Size } from "@/types";
import { Filter } from "./filter";
import { MobileFilters } from "./mobile-filters";

interface CategoryBrowserProps {
  categoryId: string;
  /** The current page of products, already filtered, sorted and sliced on the server. */
  products: Product[];
  page: Page<Product>;
  sort: SortKey;
  sizes: Size[];
  colors: Color[];
}

export const CategoryBrowser = ({ categoryId, products, page, sort, sizes, colors }: CategoryBrowserProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const toHref = useStoreHref();

  const sizeId = searchParams.get("sizeId");
  const colorId = searchParams.get("colorId");
  const activeSize = sizes.find((size) => size.id === sizeId);
  const activeColor = colors.find((color) => color.id === colorId);
  const hasFilters = Boolean(sizeId || colorId);
  const path = toHref(`/categories/${categoryId}`);
  const kept = keepParams(Object.fromEntries(searchParams.entries()), ["sizeId", "colorId"]);
  const linkParams = sort === "newest" ? kept : { ...kept, sort };

  const clear = (key: "sizeId" | "colorId") => {
    const query = { ...queryString.parse(searchParams.toString()), [key]: null, page: null };
    router.push(queryString.stringifyUrl({ url: location.pathname, query }, { skipNull: true }), { scroll: false });
  };

  const chip =
    "flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-mint/50 bg-mint/10 pl-3.5 pr-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-mint/20";

  return (
    <div className="pb-10 pt-8 sm:pt-12">
      <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-x-14">
        <aside aria-label="Filters" className="hidden lg:block">
          <Filter valueKey="sizeId" name="Sizes" data={sizes} />
          <Filter valueKey="colorId" name="Colours" data={colors} />
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line pb-4">
            <p className="mono text-[13px] text-ink-2" aria-live="polite">
              {page.total} {page.total === 1 ? "result" : "results"}
            </p>
            <div className="flex items-center gap-3">
              <MobileFilters sizes={sizes} colors={colors} />
              <SortControl action={path} sort={sort} preserved={kept} />
            </div>
          </div>

          {hasFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Active filters" role="group">
              {activeSize && (
                <button type="button" className={chip} onClick={() => clear("sizeId")} aria-label={`Remove filter: size ${activeSize.name}`}>
                  <span className="text-ink-2">Size</span> {activeSize.name}
                  <X aria-hidden="true" size={15} />
                </button>
              )}
              {activeColor && (
                <button type="button" className={chip} onClick={() => clear("colorId")} aria-label={`Remove filter: colour ${activeColor.name}`}>
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                    style={{ backgroundColor: activeColor.value }}
                  />
                  {activeColor.name}
                  <X aria-hidden="true" size={15} />
                </button>
              )}
              <ButtonLink href={`/categories/${categoryId}`} variant="quiet" size="sm" scroll={false} className={cn("px-3 text-dim")}>
                Reset all
              </ButtonLink>
            </div>
          )}

          <div className="mt-8">
            {page.total === 0 ? (
              <NoResults
                title={hasFilters ? "Nothing matches these filters" : "No products here yet"}
                message={hasFilters ? "Try removing one, or reset them all." : "This category has no products at the moment."}
              >
                {hasFilters ? (
                  <ButtonLink href={`/categories/${categoryId}`} size="sm" scroll={false}>
                    Reset filters
                  </ButtonLink>
                ) : (
                  <ButtonLink href="/products" size="sm" arrow>
                    Browse all products
                  </ButtonLink>
                )}
              </NoResults>
            ) : (
              <>
                <h2 className="sr-only">Products</h2>
                <ProductGrid items={products} columns={3} priorityCount={3} />
                <Pagination page={page} path={path} params={linkParams} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
