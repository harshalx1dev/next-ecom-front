"use client";

import { SafeImage } from "@/components/ui/safe-image";
import Link from "@/components/store-link";
import { CSSProperties, useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";

export interface CaseItem {
  id: string;
  name: string;
  price: string;
  image: string;
  href: string;
  colorName?: string;
  colorValue?: string;
}

interface DisplayCaseProps {
  items: CaseItem[];
  /** Used for the empty state caption. */
  emptyText?: string;
}

// A line-drawn display case that draws itself once. Featured products crossfade inside it.
export const DisplayCase = ({ items, emptyText = "Nothing on display yet." }: DisplayCaseProps) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = items[index] ?? null;

  useEffect(() => {
    if (items.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % items.length), 4800);
    return () => window.clearInterval(timer);
  }, [items.length, paused]);

  const glow = active?.colorValue || "var(--mint)";

  return (
    <figure
      className="mx-auto w-[72%] max-w-[440px] sm:w-[56%] lg:ml-auto lg:mr-0 lg:w-full"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative aspect-[400/520]" style={{ "--glow": glow } as CSSProperties}>
        {/* floor glow in the product's own colour */}
        <div
          aria-hidden="true"
          className="absolute -bottom-2 left-[6%] right-[6%] h-10 rounded-[50%] blur-2xl transition-[background-color,opacity] duration-1000"
          style={{ backgroundColor: glow, opacity: "var(--glow-o)" }}
        />

        {/* the window: arch-topped, images crossfade inside */}
        <div
          className="spill absolute overflow-hidden bg-raised"
          style={{
            left: "11%",
            width: "78%",
            top: "7.69%",
            height: "82.7%",
            borderRadius: "9999px 9999px 0 0",
          }}
        >
          {items.map((item, i) => (
            <SafeImage
              key={item.id}
              src={item.image}
              alt={i === index ? item.name : ""}
              aria-hidden={i === index ? undefined : true}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 34vw, 70vw"
              data-on={i === index}
              className="case-fade object-cover object-center"
            />
          ))}
        </div>

        <svg viewBox="0 0 400 520" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          {/* outer case */}
          <path pathLength={1} className="draw line-art" style={{ "--d": 0 } as CSSProperties} d="M24 500V196A176 176 0 0 1 376 196V500" />
          {/* glass edge, lit in mint */}
          <path pathLength={1} className="draw line-art-strong" style={{ "--d": 1 } as CSSProperties} d="M44 470V196A156 156 0 0 1 356 196V470Z" />
          {/* sheen */}
          <path pathLength={1} className="draw line-art" style={{ "--d": 3 } as CSSProperties} d="M84 420 170 112M104 420 190 96" />
          {/* floor and plinth */}
          <path pathLength={1} className="draw line-art" style={{ "--d": 2 } as CSSProperties} d="M0 500H400" />
          <path pathLength={1} className="draw line-art" style={{ "--d": 3 } as CSSProperties} d="M64 500V514H336V500" />
          {/* registration marks */}
          <path pathLength={1} className="draw line-art" style={{ "--d": 4 } as CSSProperties} d="M12 8h10M17 3v10M378 8h10M383 3v10" />
        </svg>
      </div>

      <figcaption className="mono mt-5 flex items-center justify-between gap-4 text-[13px] text-ink-2">
        {active ? (
          <>
            <Link
              key={active.id}
              href={active.href}
              className="rise flex min-w-0 items-center gap-2.5 min-h-11 rounded-md py-2 transition-colors duration-300 hover:text-ink"
              style={{ "--d": 0 } as CSSProperties}
            >
              {active.colorValue && (
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                  style={{ backgroundColor: active.colorValue }}
                />
              )}
              <span className="truncate text-ink">{active.name}</span>
              <span aria-hidden="true" className="text-dim">/</span>
              <span className="shrink-0">{formatPrice(active.price)}</span>
              {active.colorName && <span className="hidden shrink-0 text-dim sm:inline">{active.colorName}</span>}
            </Link>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => setIndex((value) => (value + 1) % items.length)}
                aria-label={`${index + 1}/${items.length}, show next piece`}
                className="min-h-11 min-w-11 shrink-0 cursor-pointer rounded-md px-2 text-dim transition-colors duration-300 hover:text-ink"
              >
                {index + 1}/{items.length}
              </button>
            )}
          </>
        ) : (
          <span className="text-dim">{emptyText}</span>
        )}
      </figcaption>
    </figure>
  );
};
