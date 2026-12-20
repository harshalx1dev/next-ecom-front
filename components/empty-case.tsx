import { CSSProperties } from "react";

// The line-drawn display case with nothing in it. Draws itself once.
export const EmptyCase = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 400 520" aria-hidden="true" className={className}>
    <path pathLength={1} className="draw line-art" style={{ "--d": 0 } as CSSProperties} d="M24 500V196A176 176 0 0 1 376 196V500" />
    <path pathLength={1} className="draw line-art-strong" style={{ "--d": 1 } as CSSProperties} d="M44 470V196A156 156 0 0 1 356 196V470Z" />
    <path pathLength={1} className="draw line-art" style={{ "--d": 3 } as CSSProperties} d="M84 420 170 112M104 420 190 96" />
    <path pathLength={1} className="draw line-art" style={{ "--d": 2 } as CSSProperties} d="M0 500H400" />
    <path pathLength={1} className="draw line-art" style={{ "--d": 3 } as CSSProperties} d="M64 500V514H336V500" />
  </svg>
);
