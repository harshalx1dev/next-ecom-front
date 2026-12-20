import { ArrowRight } from "lucide-react";
import { Billboard, Category, Product } from "@/types";
import { BRAND_NAME } from "@/lib/brand";
import { joinNames, withImage } from "@/lib/catalog";
import { ButtonLink } from "@/components/ui/custom-button";
import { Container } from "@/components/ui/container";
import { CaseItem, DisplayCase } from "./display-case";
import { HeroCanvas } from "./hero-canvas";
import { KineticText, wordCount } from "./kinetic-text";

interface HeroProps {
  billboard?: Billboard | null;
  categories: Category[];
  products: Product[];
  featured: Product[];
}

// "The window": kinetic headline from the billboard, a line-drawn case with featured pieces inside.
export const Hero = ({ billboard, categories, products, featured }: HeroProps) => {
  const headline = billboard?.label?.trim() || BRAND_NAME;
  const names = categories.map((category) => category.name).filter(Boolean);
  const count = products.length;

  const second =
    count === 0
      ? "The catalog is empty right now."
      : names.length
        ? `${count} ${count === 1 ? "piece" : "pieces"} across ${names.length > 3 ? `${names.slice(0, 3).join(", ")} and more` : joinNames(names)}`
        : `${count} ${count === 1 ? "piece" : "pieces"} in the catalog`;

  const onDisplay = withImage(featured.length ? featured : products).slice(0, 4);
  const items: CaseItem[] = onDisplay.map((product) => ({
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0].url,
    href: `/products/${product.id}`,
    colorName: product.color?.name,
    colorValue: product.color?.value,
  }));

  const firstCategory = categories[0];
  const imageUrl = billboard?.imageUrl;

  return (
    <section className="relative isolate -mt-16 overflow-hidden">
      {/* atmosphere: billboard image (darkened), aura, curves, particles, vignette */}
      {imageUrl && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.2] brightness-[0.7] saturate-75 [mask-image:linear-gradient(to_bottom,black_30%,transparent)]"
          style={{ backgroundImage: `url(${JSON.stringify(imageUrl)})` }}
        />
      )}
      <div aria-hidden="true" className="hero-aura absolute inset-0 -z-10" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-10 size-full opacity-70"
      >
        <path pathLength={1} className="draw line-art" style={{ ["--d" as string]: 2 }} d="M-20 640C240 520 420 760 700 600S1180 360 1460 470" />
        <path pathLength={1} className="draw line-art" style={{ ["--d" as string]: 4 }} d="M-20 220C300 90 520 330 820 200S1240 70 1460 150" />
        <path pathLength={1} className="draw line-art" style={{ ["--d" as string]: 6 }} d="M1000 820C1060 560 1240 520 1460 560" />
      </svg>
      <div className="absolute inset-0 -z-10">
        <HeroCanvas />
      </div>
      <div aria-hidden="true" className="vignette pointer-events-none absolute inset-0 -z-10" />

      <Container className="relative">
        <div className="grid min-h-[min(100svh,860px)] items-center gap-10 pb-14 pt-[calc(4rem+2.5rem)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:pb-20 lg:pt-28">
          <div>
            <h1 className="display text-[clamp(2.7rem,6.6vw,5.8rem)] text-ink">
              <span className="block">
                <KineticText text={headline} />
              </span>
              <span className="display-2 mt-3 block text-[0.56em] leading-[1.08] tracking-[-0.035em]">
                <KineticText text={second} startAt={wordCount(headline)} />
              </span>
            </h1>

            <div className="rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: 6 }}>
              <ButtonLink href="/products" arrow>
                Shop all
              </ButtonLink>
              {firstCategory && (
                <ButtonLink href={`/categories/${firstCategory.id}`} variant="secondary">
                  Browse {firstCategory.name}
                  <ArrowRight aria-hidden="true" size={18} strokeWidth={2} className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1" />
                </ButtonLink>
              )}
            </div>
          </div>

          <DisplayCase items={items} />
        </div>
      </Container>
    </section>
  );
};
