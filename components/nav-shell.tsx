"use client";

import { useEffect, useState } from "react";

// Sticky header shell. Transparent over the hero; a surface and a hairline arrive after scrolling.
export const NavShell = ({ children }: { children: React.ReactNode }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav-shell sticky top-0 z-40" data-scrolled={scrolled}>
      {children}
    </header>
  );
};
