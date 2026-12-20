import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import Link from "@/components/store-link";
import { ButtonHTMLAttributes, ComponentProps, forwardRef } from "react";

export const buttonStyles = cva(
  "group/btn inline-flex w-auto shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border font-semibold transition-[transform,background-color,color,border-color,opacity,box-shadow] duration-300 ease-out-expo active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "border-mint bg-mint text-on-mint hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_var(--mint)] disabled:hover:shadow-none",
        secondary:
          "border-line bg-surface/60 text-ink hover:-translate-y-0.5 hover:border-ink-2 hover:bg-raised disabled:hover:bg-surface/60",
        quiet:
          "border-transparent bg-transparent text-ink hover:bg-raised",
      },
      size: {
        md: "h-[52px] px-7 text-base",
        sm: "h-11 px-5 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonStyleProps = VariantProps<typeof buttonStyles>;

const Arrow = () => (
  <ArrowRight
    aria-hidden="true"
    size={18}
    strokeWidth={2}
    className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1"
  />
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonStyleProps {
  arrow?: boolean;
}

export const CustomButton = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, children, type = "button", variant, size, arrow, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonStyles({ variant, size }), className)}
        {...props}
        type={type}
      >
        {children}
        {arrow && <Arrow />}
      </button>
    );
  }
);

CustomButton.displayName = "CustomButton";

interface ButtonLinkProps extends ComponentProps<typeof Link>, ButtonStyleProps {
  arrow?: boolean;
}

export const ButtonLink = ({
  className,
  children,
  variant,
  size,
  arrow,
  ...props
}: ButtonLinkProps) => {
  return (
    <Link className={cn(buttonStyles({ variant, size }), className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
};
