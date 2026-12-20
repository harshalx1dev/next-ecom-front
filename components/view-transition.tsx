"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Shared-element transitions between a product card and its page, as progressive
// enhancement: browsers without the View Transitions API just navigate normally.

let release: (() => void) | null = null;

type TransitionDocument = Document & {
  startViewTransition?: (callback: () => Promise<void> | void) => unknown;
};

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Navigates with a view transition. `source` is the element (usually a card image)
 * that should morph into the element named "product-image" on the next page.
 * Returns false when the browser cannot do it, so the caller can fall back to a normal link click.
 */
export const navigateWithTransition = (
  push: (href: string) => void,
  href: string,
  source: HTMLElement | null
): boolean => {
  const doc = document as TransitionDocument;
  if (!doc.startViewTransition || reduced()) return false;

  if (source) source.style.setProperty("view-transition-name", "product-image");

  doc.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, 1800);
        release = () => {
          window.clearTimeout(timer);
          if (source) source.style.removeProperty("view-transition-name");
          resolve();
        };
        push(href);
      })
  );
  return true;
};

/** Resolves a pending transition once the new route has rendered. */
export const ViewTransitionGate = () => {
  const pathname = usePathname();

  useEffect(() => {
    if (!release) return;
    const done = release;
    release = null;
    requestAnimationFrame(() => requestAnimationFrame(done));
  }, [pathname]);

  return null;
};
