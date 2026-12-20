import { Container } from "@/components/ui/container";
import { ProductGridSkeleton, Skeleton } from "@/components/skeleton";

const Loading = () => (
  <Container>
    <div role="status" aria-label="Loading" className="pb-10 pt-12 sm:pt-16">
      <Skeleton className="h-12 w-3/4 max-w-xl rounded-xl" />
      <Skeleton className="mt-3 h-8 w-1/2 max-w-sm rounded-xl" />
      <div className="mt-12">
        <ProductGridSkeleton />
      </div>
    </div>
  </Container>
);

export default Loading;
