import { Category } from "@/types";
import { Container } from "./ui/container";
import { KineticText, wordCount } from "./home/kinetic-text";

// Full-bleed band under the nav: the category's billboard image (darkened) and a kinetic label.
export const CategoryBand = ({ category }: { category: Category }) => {
  const imageUrl = category.billboard?.imageUrl;
  const label = category.billboard?.label?.trim();

  return (
    <section className="relative isolate -mt-16 overflow-hidden border-b border-line">
      {imageUrl && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-cover bg-center opacity-[0.28] brightness-[0.75] saturate-75"
          style={{ backgroundImage: `url(${JSON.stringify(imageUrl)})` }}
        />
      )}
      <div aria-hidden="true" className="hero-aura absolute inset-0 -z-10" />
      <svg aria-hidden="true" viewBox="0 0 1440 360" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full opacity-70">
        <path pathLength={1} className="draw line-art" style={{ ["--d" as string]: 1 }} d="M-20 280C260 200 520 330 820 240S1240 150 1460 230" />
      </svg>
      <div aria-hidden="true" className="vignette absolute inset-0 -z-10" />
      <Container>
        <div className="flex min-h-[clamp(280px,34vw,400px)] items-end pb-10 pt-28 sm:pb-14">
          <h1 className="display text-[clamp(2.7rem,7vw,6rem)] text-ink">
            <span className="block">
              <KineticText text={category.name} />
            </span>
            {label && label !== category.name && (
              <span className="display-2 mt-2 block text-ink-2 text-[0.42em] leading-[1.1] tracking-[-0.03em]">
                <KineticText text={label} startAt={wordCount(category.name)} />
              </span>
            )}
          </h1>
        </div>
      </Container>
    </section>
  );
};
