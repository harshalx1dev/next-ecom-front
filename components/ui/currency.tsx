import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";

// Prices are data, so they are set in Geist Mono with tabular figures.
export const Currency = ({ value, className }: { value?: string | number; className?: string }) => {
  return (
    <span className={cn("mono font-medium", className)}>{formatPrice(value)}</span>
  )
}
