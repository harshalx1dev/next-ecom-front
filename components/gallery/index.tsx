"use client";

import { SafeImage } from "@/components/ui/safe-image";
import { CSSProperties, PointerEvent, useCallback, useRef, useState } from "react";
import { Image as ImageType } from "@/types";
import { cn } from "@/lib/utils";

interface GalleryProps {
  images: ImageType[];
  /** Product name, used for image descriptions. */
  name?: string;
  /** The product's own colour; it spills as a glow under the stage. */
  glow?: string;
  /** Names the stage so a product card can morph into it (view transitions). */
  shared?: boolean;
  sizes?: string;
}

// Swipeable on touch (scroll-snap + "1/3" counter), cursor-follow zoom on desktop pointers.
export const Gallery = ({
  images,
  name = "Product",
  glow,
  shared,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: GalleryProps) => {
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const raf = useRef(0);

  const onScroll = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = scroller.current;
      if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
    });
  }, []);

  const go = (target: number) => {
    const el = scroller.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--zx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--zy", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  if (!images?.length) {
    return (
      <div className="plinth plinth-lg" style={{ "--glow": glow || undefined } as CSSProperties}>
        <div className="grid aspect-square place-items-center rounded-card border border-line bg-surface text-dim">
          <span className="mono text-sm">No images</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="plinth plinth-lg" style={{ "--glow": glow || undefined } as CSSProperties}>
        <div
          data-fly-origin="gallery"
          className="relative overflow-hidden rounded-card border border-line bg-surface has-[>[tabindex]:focus-visible]:outline-2 has-[>[tabindex]:focus-visible]:outline-offset-[3px] has-[>[tabindex]:focus-visible]:outline-mint"
          style={shared ? ({ viewTransitionName: "product-image" } as CSSProperties) : undefined}
        >
          <div
            ref={scroller}
            onScroll={onScroll}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label={`${name} images`}
            className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
          >
            {images.map((image, i) => (
              <div
                key={image.id}
                onPointerMove={onMove}
                className="zoomable relative aspect-square w-full shrink-0 snap-center overflow-hidden"
              >
                <SafeImage
                  fill
                  priority={i === 0}
                  sizes={sizes}
                  src={image.url}
                  alt={images.length > 1 ? `${name}, image ${i + 1} of ${images.length}` : name}
                  className="zoom-img object-cover object-center"
                />
              </div>
            ))}
          </div>

          {images.length > 1 && (
            <span
              aria-hidden="true"
              className="mono pointer-events-none absolute right-3 top-3 rounded-md border border-line bg-surface/90 px-2 py-1 text-xs text-ink"
            >
              {index + 1}/{images.length}
            </span>
          )}
        </div>
      </div>

      {images.length > 1 && (
        <div className="mt-5 grid grid-cols-5 gap-3 sm:gap-4">
          {images.map((image, i) => (
            <button
              key={image.id}
              type="button"
              aria-pressed={index === i}
              aria-label={`Show ${name} image ${i + 1}`}
              onClick={() => go(i)}
              className={cn(
                "relative flex cursor-pointer flex-col gap-2 rounded-md transition-opacity duration-300",
                index === i ? "opacity-100" : "opacity-60 hover:opacity-100"
              )}
            >
              <span className="relative block aspect-square overflow-hidden rounded-lg border border-line bg-surface">
                <SafeImage fill sizes="110px" src={image.url} alt="" className="object-cover object-center" />
              </span>
              <span aria-hidden="true" className="tab-line h-0.5 w-full bg-mint shadow-[0_0_8px_var(--mint)]" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
