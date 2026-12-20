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
import { groupByCategory } from "@/lib/catalog";

export const revalidate = 0;

const HomePage = async () => {
  const [billboards, products, categories] = await Promise.all([
    getBillboards(),
    getProducts({}),
    getCategories(),
  ]);

  const featured = products.filter((product) => product.isFeatured);
  const groups = groupByCategory(categories, products);

  return (
    <>
      <Hero billboard={billboards[0]} categories={categories} products={products} featured={featured} />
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
