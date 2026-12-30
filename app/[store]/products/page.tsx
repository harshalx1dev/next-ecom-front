import type { Metadata } from "next";
import { getProducts } from "@/actions/get-products";
import { Pagination } from "@/components/pagination";
import { SortControl } from "@/components/sort-control";
import { Container } from "@/components/ui/container";
import { NoResults } from "@/components/ui/no-results";
import { ProductGrid } from "@/components/product-grid";
import { paginate, parseSort, sortProducts, type RawSearchParams } from "@/lib/browse";
import { requireStore } from "@/lib/store";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "All products",
};

interface AllProductsPageProps {
  params: Promise<{ store: string }>;
  searchParams: Promise<RawSearchParams>;
}

const AllProductsPage = async ({ params, searchParams }: AllProductsPageProps) => {
  const store = await requireStore((await params).store);
  const query = await searchParams;
  const sort = parseSort(query.sort);
  const products = await getProducts(store.id);
  const page = paginate(sortProducts(products, sort), query.page);
  const path = `/${store.slug}/products`;
  const kept: Record<string, string> = sort === "newest" ? {} : { sort };

  return (
    <Container>
      <div className="pb-10 pt-12 sm:pt-16">
        <h1 className="h-section">
          <span>All products</span>
          <span className="mono !text-[0.34em] !tracking-normal !leading-normal">
            {products.length} {products.length === 1 ? "product" : "products"}
          </span>
        </h1>
        {products.length > 0 && (
          <div className="mt-8 flex justify-end border-b border-line pb-4">
            <SortControl action={path} sort={sort} />
          </div>
        )}
        <div className={products.length > 0 ? "mt-8" : "mt-10"}>
          {products.length === 0 ? (
            <NoResults title="No products yet" message="This store has not added any products. Check back soon." />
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

export default AllProductsPage;
