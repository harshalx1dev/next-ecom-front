import { PackageSearch } from "lucide-react";
import { ReactNode } from "react";

interface NoResultsProps {
  title?: string;
  message?: string;
  children?: ReactNode;
}

export const NoResults = ({
  title = "No results found",
  message = "There is nothing to show here right now.",
  children,
}: NoResultsProps) => {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-card border border-dashed border-line px-6 py-16 text-center">
      <PackageSearch aria-hidden="true" size={30} strokeWidth={1.5} className="text-dim" />
      <p className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-ink-2">{message}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
};
