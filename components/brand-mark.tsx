interface BrandMarkProps {
  className?: string;
}

// Arched shop-window mark with a V cut from it. Inherits colour from the parent.
export const BrandMark = ({ className }: BrandMarkProps) => {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M4 30V13C4 6.4 9.4 1 16 1s12 5.4 12 12v17H4Zm6.2-19 5.8 14 5.8-14h-3.2L16 18.2 13.4 11h-3.2Z"
      />
    </svg>
  );
};
