import { getProducts } from "@/actions/get-products";
import { Container } from "@/components/ui/container";
import { NoResults } from "@/components/ui/no-results";
import { ProductGrid } from "@/components/product-grid";
import { requireStore } from "@/lib/store";

export const revalidate = 0;

export const metadata = {
  title: "All products",
};

const AllProductsPage = async ({ params }: { params: Promise<{ store: string }> }) => {
  const store = await requireStore((await params).store);
  const products = await getProducts(store.id);

  return (
    <Container>
      <div className="pb-10 pt-12 sm:pt-16">
        <h1 className="h-section">
          <span>All products</span>
          <span className="mono !text-[0.34em] !tracking-normal !leading-normal">
            {products.length} {products.length === 1 ? "product" : "products"}
          </span>
        </h1>
        <div className="mt-10">
          {products.length === 0 ? (
            <NoResults title="No products yet" message="This store has not added any products. Check back soon." />
          ) : (
            <ProductGrid items={products} priorityCount={4} />
          )}
        </div>
      </div>
    </Container>
  );
};

export default AllProductsPage;
