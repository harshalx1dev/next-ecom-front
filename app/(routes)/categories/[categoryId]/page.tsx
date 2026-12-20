import { getCategory } from "@/actions/get-category";
import { getColors } from "@/actions/get-colors";
import { getProducts } from "@/actions/get-products";
import { getSizes } from "@/actions/get-sizes";
import { CategoryBand } from "@/components/category-band";
import { Container } from "@/components/ui/container";
import { CategoryBrowser } from "./_components/category-browser";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  params: Promise<{ categoryId: string }>;
  searchParams: Promise<{
    colorId: string;
    sizeId: string;
  }>
}

const CategoryPage = async ({ params, searchParams }: CategoryPageProps) => {
  const { categoryId } = await params;
  const { colorId, sizeId } = await searchParams;
  const [products, sizes, colors, category] = await Promise.all([
    getProducts({ categoryId, colorId, sizeId }),
    getSizes(categoryId),
    getColors(),
    getCategory(categoryId),
  ]);
  if (!category) notFound();

  return (
    <>
      <CategoryBand category={category} />
      <Container>
        <CategoryBrowser categoryId={categoryId} products={products} sizes={sizes} colors={colors} />
      </Container>
    </>
  )
}

export default CategoryPage;
