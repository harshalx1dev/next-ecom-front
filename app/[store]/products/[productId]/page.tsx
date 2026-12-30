import type { Metadata } from "next";
import { getProduct } from "@/actions/get-product";
import { getProducts } from "@/actions/get-products";
import { Gallery } from "@/components/gallery";
import { Info } from "@/components/info";
import { ProductRail } from "@/components/product-rail";
import { RecentlyViewed } from "@/components/recently-viewed";
import { Container } from "@/components/ui/container";
import { notFound } from "next/navigation";
import Link from "@/components/store-link";
import { JsonLd } from "@/components/json-ld";
import { getStoreBySlug, requireStore } from "@/lib/store";
import { productDescription, productJsonLd } from "@/lib/seo";

type ProductPageProps = { params: Promise<{ store: string; productId: string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { store: slug, productId } = await params;
  const store = await getStoreBySlug(slug);
  if (!store) return {};
  const product = await getProduct(store.id, productId);
  if (!product) return { title: "Product not found" };
  const description = productDescription(product);
  const image = product.images?.[0]?.url;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/${store.slug}/products/${product.id}` },
    openGraph: {
      title: `${product.name} | ${store.name}`,
      description,
      type: "website",
      siteName: store.name,
      ...(image ? { images: [{ url: image, alt: product.name }] } : {}),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title: product.name, description },
  };
}

const ProductPage = async ({ params }: ProductPageProps) => {
  const { store: slug, productId } = await params;
  const store = await requireStore(slug);
  const product = await getProduct(store.id, productId);
  if (!product) notFound();
  const suggestedProducts = await getProducts(store.id, { categoryId: product.category?.id });
  const related = suggestedProducts.filter((item) => item.id !== product.id);

  const crumb = "-my-[13px] inline-block rounded-sm py-[13px] transition-colors duration-300 hover:text-ink";

  return (
    <Container>
      <JsonLd data={productJsonLd(store.slug, product)} />
      <div className="pb-28 pt-8 sm:pt-10 lg:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-dim">
            <li>
              <Link href="/" className={`${crumb} -mx-1 px-1`}>Home</Link>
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
