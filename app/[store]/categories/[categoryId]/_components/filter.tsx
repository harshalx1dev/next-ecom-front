"use client";

import { cn } from "@/lib/utils";
import { Color, Size } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import queryString from "query-string";

interface FilterProps {
  data: (Size | Color)[];
  valueKey: string;
  name: string;
}

export const Filter = ({ data, name, valueKey }: FilterProps) => {
  const searchParams = useSearchParams();
  const navRouter = useRouter();

  const selectedValue = searchParams.get(valueKey);
  const isColor = valueKey === "colorId";

  const handleClick = (id: string) => {
    const current = queryString.parse(searchParams.toString());
    const query = {
      ...current,
      [valueKey]: id,
      page: null,
    }

    if (current[valueKey] === id) {
      query[valueKey] = null;
    }

    const url = queryString.stringifyUrl({
      url: location.href,
      query
    }, { skipNull: true })

    navRouter.push(url, { scroll: false });
  }

  if (!data?.length) return null;

  return (
    <div className="mb-8">
      <h3 className="font-display text-sm font-medium text-dim">{name}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {data.map((filter) => {
          const selected = selectedValue === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={selected}
              onClick={() => handleClick(filter.id)}
              className={cn(
                "flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-[15px] font-medium transition-[border-color,background-color,color] duration-300 ease-out-expo",
                selected
                  ? "border-mint bg-mint/10 text-ink"
                  : "border-line bg-surface text-ink-2 hover:border-ink-2 hover:text-ink"
              )}
            >
              {isColor && (
                <span
                  aria-hidden="true"
                  className="size-3.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                  style={{ backgroundColor: filter.value }}
                />
              )}
              {filter.name}
            </button>
          );
        })}
      </div>
    </div>
  )
}
