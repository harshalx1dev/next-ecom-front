import { Container } from "@/components/ui/container";
import { ProductGridSkeleton, Skeleton } from "@/components/skeleton";

const Loading = () => (
  <div role="status" aria-label="Loading category">
    <div className="-mt-16 border-b border-line">
      <Container>
        <div className="flex min-h-[clamp(280px,34vw,400px)] items-end pb-10 pt-28 sm:pb-14">
          <Skeleton className="h-16 w-3/4 max-w-lg rounded-xl" />
        </div>
      </Container>
    </div>
    <Container>
      <div className="pb-10 pt-12 lg:grid lg:grid-cols-[220px_1fr] lg:gap-x-14">
        <div className="hidden space-y-4 lg:block">
          <Skeleton className="h-4 w-16 rounded-md" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-4 w-16 rounded-md" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
        <ProductGridSkeleton count={6} columns={3} />
      </div>
    </Container>
  </div>
);

export default Loading;
