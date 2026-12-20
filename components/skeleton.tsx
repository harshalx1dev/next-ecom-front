import { cn } from "@/lib/utils";

// Slow shimmer placeholder. The shimmer is removed under reduced motion (globals.css).
export const Skeleton = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn("skeleton", className)} />
);

export const ProductGridSkeleton = ({ count = 8, columns = 4 }: { count?: number; columns?: 3 | 4 }) => (
  <div
    className={cn(
      "grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 sm:gap-y-11",
      columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
    )}
  >
    {Array.from({ length: count }, (_, index) => (
      <div key={index}>
        <Skeleton className="aspect-[4/5]" />
        <Skeleton className="mt-3.5 h-4 w-2/3 rounded-md" />
        <Skeleton className="mt-2 h-3.5 w-1/3 rounded-md" />
      </div>
    ))}
  </div>
);
