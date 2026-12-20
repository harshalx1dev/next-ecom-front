import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

// Fluid storefront gutter, capped on very wide screens.
export const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={cn("mx-auto w-full max-w-[1440px] px-gutter", className)}>
      {children}
    </div>
  );
};
