import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonStyles } from "@/components/ui/custom-button";
import { hrefWith, type Page } from "@/lib/browse";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: Pick<Page<unknown>, "page" | "pageCount" | "total" | "from" | "to">;
  /** Full path of the page, including the store slug. */
  path: string;
  /** Other query params to keep on the links (sort, filters, q). */
  params?: Record<string, string>;
}

const stepClass = cn(buttonStyles({ variant: "secondary", size: "sm" }));

// "Showing X-Y of N" plus Previous / Next links that keep the other query params.
export const Pagination = ({ page, path, params = {} }: PaginationProps) => {
  if (page.total === 0) return null;
  const link = (target: number) => hrefWith(path, { ...params, page: target > 1 ? String(target) : undefined });
  const hasPrev = page.page > 1;
  const hasNext = page.page < page.pageCount;

  return (
    <nav aria-label="Pagination" className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line pt-6">
      <p className="mono text-[13px] text-ink-2" aria-live="polite">
        Showing {page.from}-{page.to} of {page.total}
      </p>
      {page.pageCount > 1 && (
        <div className="flex items-center gap-3">
          {hasPrev ? (
            <Link href={link(page.page - 1)} rel="prev" className={stepClass}>
              <ArrowLeft aria-hidden="true" size={18} strokeWidth={2} />
              Previous
            </Link>
          ) : (
            <span aria-disabled="true" className={cn(stepClass, "pointer-events-none opacity-50")}>
              <ArrowLeft aria-hidden="true" size={18} strokeWidth={2} />
              Previous
            </span>
          )}
          <span className="mono text-[13px] text-dim">
            Page {page.page} of {page.pageCount}
          </span>
          {hasNext ? (
            <Link href={link(page.page + 1)} rel="next" className={stepClass}>
              Next
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
            </Link>
          ) : (
            <span aria-disabled="true" className={cn(stepClass, "pointer-events-none opacity-50")}>
              Next
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
            </span>
          )}
        </div>
      )}
    </nav>
  );
};
