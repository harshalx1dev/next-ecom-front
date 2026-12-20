import type { Metadata } from "next";
import { getBillboards } from "@/actions/get-billboards";
import { getCategories } from "@/actions/get-categories";
import { getProducts } from "@/actions/get-products";
import { CategoryRows } from "@/components/home/category-rows";
import { EverythingGrid } from "@/components/home/everything-grid";
import { FeaturedStage } from "@/components/home/featured-stage";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Lookbook } from "@/components/home/lookbook";
import { Ticker } from "@/components/home/ticker";
import { groupByCategory, joinNames } from "@/lib/catalog";
import { getStoreBySlug, requireStore } from "@/lib/store";

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ store: string }> }): Promise<Metadata> {
  const store = await getStoreBySlug((await params).store);
  if (!store) return {};
  const categories = await getCategories(store.id);
  const names = categories.map((category) => category.name).filter(Boolean).slice(0, 4);
  const description = names.length
    ? `Shop ${store.name}: ${joinNames(names)}. Filter by size and colour.`
    : `Shop ${store.name} by category, size and colour.`;
  const image = (await getBillboards(store.id))[0]?.imageUrl;
  return {
    title: { absolute: store.name },
    description,
    alternates: { canonical: `/${store.slug}` },
    openGraph: {
      title: store.name,
      description,
      type: "website",
      siteName: store.name,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

const HomePage = async ({ params }: { params: Promise<{ store: string }> }) => {
  const store = await requireStore((await params).store);
  const [billboards, products, categories] = await Promise.all([
    getBillboards(store.id),
    getProducts(store.id),
    getCategories(store.id),
  ]);

  const featured = products.filter((product) => product.isFeatured);
  const groups = groupByCategory(categories, products);

  return (
    <>
      <Hero storeName={store.name} billboard={billboards[0]} categories={categories} products={products} featured={featured} />
      <Ticker categories={categories} products={products} />
      <FeaturedStage items={featured} />
      <CategoryRows groups={groups} />
      <Lookbook products={products} />
      <EverythingGrid products={products} groups={groups} />
      <HowItWorks />
    </>
  );
};

export default HomePage;
