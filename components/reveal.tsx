"use client";

import { CSSProperties, ElementType, ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  /** Position in a row; sets the 70ms stagger via the --i CSS variable. */
  index?: number;
  as?: ElementType;
  className?: string;
}

// Fades and lifts its children in once, the first time they scroll into view.
// The motion itself lives in globals.css (.rv) and is disabled for reduced motion.
export const Reveal = ({ children, index = 0, as: Tag = "div", className }: RevealProps) => {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("rv", inView && "in", className)}
      style={{ "--i": index } as CSSProperties}
    >
      {children}
    </Tag>
  );
};
