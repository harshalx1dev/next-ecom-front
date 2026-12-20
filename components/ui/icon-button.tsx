import { cn } from "@/lib/utils";
import { MouseEventHandler } from "react";

interface IconButtonProps {
  onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
  icon: React.ReactElement;
  /** Accessible name; icon-only buttons need one. */
  label: string;
  className?: string;
}

export const IconButton = ({ icon, onClick, label, className }: IconButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-[background-color,transform] duration-300 ease-out-expo hover:bg-raised active:scale-95",
        className
      )}
    >
      {icon}
    </button>
  );
};
