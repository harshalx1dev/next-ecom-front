"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, type FormEvent } from "react";
import { useStoreHref } from "@/components/store-context";
import { cn } from "@/lib/utils";

interface SearchFormProps {
  defaultValue?: string;
  className?: string;
  /** Called after a client-side navigation, e.g. to close the mobile sheet. */
  onNavigate?: () => void;
  autoFocus?: boolean;
}

// A native GET form to /{slug}/search?q=..., so it works without JS. With JS it navigates client-side.
export const SearchForm = ({ defaultValue = "", className, onNavigate, autoFocus }: SearchFormProps) => {
  const router = useRouter();
  const toHref = useStoreHref();
  const id = useId();
  const action = toHref("/search");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    router.push(q ? `${action}?q=${encodeURIComponent(q)}` : action);
    onNavigate?.();
  };

  return (
    <form role="search" action={action} method="get" onSubmit={onSubmit} className={cn("relative", className)}>
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <input
        id={id}
        type="search"
        name="q"
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Search products"
        className="h-11 w-full rounded-full border border-line bg-surface pl-11 pr-4 text-[15px] text-ink placeholder:text-dim transition-colors duration-300 hover:border-ink-2 focus-visible:border-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute left-0 top-0 grid size-11 cursor-pointer place-items-center rounded-full text-dim transition-colors duration-300 hover:text-ink"
      >
        <Search aria-hidden="true" size={18} strokeWidth={1.8} />
      </button>
    </form>
  );
};
