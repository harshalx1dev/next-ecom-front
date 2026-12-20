import type { Metadata } from "next";
import { getCategory } from "@/actions/get-category";
import { getColors } from "@/actions/get-colors";
import { getProducts } from "@/actions/get-products";
import { getSizes } from "@/actions/get-sizes";
import { CategoryBand } from "@/components/category-band";
import { Container } from "@/components/ui/container";
import { CategoryBrowser } from "./_components/category-browser";
import { notFound } from "next/navigation";
import { paginate, parseSort, sortProducts, type RawSearchParams } from "@/lib/browse";
import { getStoreBySlug, requireStore } from "@/lib/store";

interface CategoryPageProps {
  params: Promise<{ store: string; categoryId: string }>;
  searchParams: Promise<RawSearchParams>;
}

export async function generateMetadata({ params }: Pick<CategoryPageProps, "params">): Promise<Metadata> {
  const { store: slug, categoryId } = await params;
  const store = await getStoreBySlug(slug);
  if (!store) return {};
  const category = await getCategory(store.id, categoryId);
  if (!category) return { title: "Category not found" };
  const description = `Shop ${category.name} at ${store.name}. Filter by size and colour.`;
  const image = category.billboard?.imageUrl;
  return {
    title: category.name,
    description,
    alternates: { canonical: `/${store.slug}/categories/${category.id}` },
    openGraph: {
      title: `${category.name} | ${store.name}`,
      description,
      type: "website",
      siteName: store.name,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

const CategoryPage = async ({ params, searchParams }: CategoryPageProps) => {
  const { store: slug, categoryId } = await params;
  const store = await requireStore(slug);
  const query = await searchParams;
  const colorId = typeof query.colorId === "string" ? query.colorId : undefined;
  const sizeId = typeof query.sizeId === "string" ? query.sizeId : undefined;
  const sort = parseSort(query.sort);
  const [products, sizes, colors, category] = await Promise.all([
    getProducts(store.id, { categoryId, colorId, sizeId }),
    getSizes(store.id, categoryId),
    getColors(store.id),
    getCategory(store.id, categoryId),
  ]);
  if (!category) notFound();
  const page = paginate(sortProducts(products, sort), query.page);

  return (
    <>
      <CategoryBand category={category} />
      <Container>
        <CategoryBrowser categoryId={categoryId} products={page.items} page={page} sort={sort} sizes={sizes} colors={colors} />
      </Container>
    </>
  )
}

export default CategoryPage;
