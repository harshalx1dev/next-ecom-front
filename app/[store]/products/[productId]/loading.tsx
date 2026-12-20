import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/skeleton";

const Loading = () => (
  <Container>
    <div role="status" aria-label="Loading product" className="pb-20 pt-8 sm:pt-10">
      <Skeleton className="h-4 w-56 rounded-md" />
      <div className="mt-6 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-16">
        <div>
          <Skeleton className="aspect-square" />
          <div className="mt-5 grid grid-cols-5 gap-3">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton key={index} className="aspect-square rounded-lg" />
            ))}
          </div>
        </div>
        <div className="mt-12 lg:mt-0">
          <Skeleton className="h-14 w-4/5 rounded-xl" />
          <Skeleton className="mt-5 h-9 w-32 rounded-lg" />
          <Skeleton className="mt-8 h-40 rounded-xl" />
          <Skeleton className="mt-8 h-[52px] w-full rounded-xl sm:w-72" />
        </div>
      </div>
    </div>
  </Container>
);

export default Loading;
