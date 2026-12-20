import { getProduct } from "@/actions/get-product";
import { getProducts } from "@/actions/get-products";
import { Gallery } from "@/components/gallery";
import { Info } from "@/components/info";
import { ProductRail } from "@/components/product-rail";
import { RecentlyViewed } from "@/components/recently-viewed";
import { Container } from "@/components/ui/container";
import { notFound } from "next/navigation";
import Link from "@/components/store-link";
import { requireStore } from "@/lib/store";

const ProductPage = async ({ params }: { params: Promise<{ store: string; productId: string }> }) => {
  const { store: slug, productId } = await params;
  const store = await requireStore(slug);
  const product = await getProduct(store.id, productId);
  if (!product) notFound();
  const suggestedProducts = await getProducts(store.id, { categoryId: product.category?.id });
  const related = suggestedProducts.filter((item) => item.id !== product.id);

  const crumb = "rounded-sm transition-colors duration-300 hover:text-ink";

  return (
    <Container>
      <div className="pb-28 pt-8 sm:pt-10 lg:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-dim">
            <li>
              <Link href="/" className={crumb}>Home</Link>
            </li>
            {product.category?.name && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/categories/${product.category.id}`} className={crumb}>{product.category.name}</Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="max-w-[60vw] truncate text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-6 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-x-16">
          <Gallery images={product.images} name={product.name} glow={product.color?.value} shared />
          <div className="mt-12 lg:sticky lg:top-24 lg:mt-0">
            <Info product={product} />
          </div>
        </div>

        <ProductRail title={product.category?.name ? `Also in ${product.category.name}` : "Related items"} items={related} />
        <RecentlyViewed currentId={product.id} />
      </div>
    </Container>
  );
};

export default ProductPage;
