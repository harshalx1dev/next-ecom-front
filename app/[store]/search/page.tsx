import type { Metadata } from "next";
import { getProducts } from "@/actions/get-products";
import { Pagination } from "@/components/pagination";
import { ProductGrid } from "@/components/product-grid";
import { SearchForm } from "@/components/search-form";
import { SortControl } from "@/components/sort-control";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/custom-button";
import { NoResults } from "@/components/ui/no-results";
import { first, paginate, parseSort, searchProducts, sortProducts, type RawSearchParams } from "@/lib/browse";
import { requireStore } from "@/lib/store";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

interface SearchPageProps {
  params: Promise<{ store: string }>;
  searchParams: Promise<RawSearchParams>;
}

const SearchPage = async ({ params, searchParams }: SearchPageProps) => {
  const store = await requireStore((await params).store);
  const query = await searchParams;
  const q = (first(query.q) ?? "").trim().slice(0, 100);
  const sort = parseSort(query.sort);
  const products = q ? await getProducts(store.id) : [];
  const matches = sortProducts(searchProducts(products, q), sort);
  const page = paginate(matches, query.page);
  const path = `/${store.slug}/search`;
  const kept: Record<string, string> = sort === "newest" ? { q } : { q, sort };

  return (
    <Container>
      <div className="pb-10 pt-12 sm:pt-16">
        <h1 className="h-section">
          <span>Search</span>
          {q && (
            <span className="mono !text-[0.34em] !tracking-normal !leading-normal">
              {matches.length} {matches.length === 1 ? "result" : "results"} for &ldquo;{q}&rdquo;
            </span>
          )}
        </h1>
        <SearchForm defaultValue={q} className="mt-8 max-w-xl xl:hidden" />

        {q && matches.length > 0 && (
          <div className="mt-8 flex justify-end border-b border-line pb-4">
            <SortControl action={path} sort={sort} preserved={{ q }} />
          </div>
        )}

        <div className="mt-8">
          {!q ? (
            <NoResults title="Search the store" message="Type a product or category name to find what you are looking for.">
              <ButtonLink href="/products" size="sm" arrow>
                Browse all products
              </ButtonLink>
            </NoResults>
          ) : matches.length === 0 ? (
            <NoResults title="No products found" message={`Nothing matches “${q}”. Check the spelling or try a shorter word.`}>
              <ButtonLink href="/products" size="sm" arrow>
                Browse all products
              </ButtonLink>
            </NoResults>
          ) : (
            <>
              <h2 className="sr-only">Products</h2>
              <ProductGrid items={page.items} priorityCount={4} />
              <Pagination page={page} path={path} params={kept} />
            </>
          )}
        </div>
      </div>
    </Container>
  );
};

export default SearchPage;
