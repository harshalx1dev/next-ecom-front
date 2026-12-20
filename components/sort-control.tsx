"use client";

import { SORTS, type SortKey } from "@/lib/browse";

interface SortControlProps {
  /** Full path of the page, including the store slug. */
  action: string;
  sort: SortKey;
  /** Other query params to keep when the sort changes (filters, q). The page resets. */
  preserved?: Record<string, string>;
}

// A plain GET form, so it works without JS; with JS the select submits on change.
export const SortControl = ({ action, sort, preserved = {} }: SortControlProps) => (
  <form action={action} method="get" className="flex items-center gap-2">
    {Object.entries(preserved).map(([key, value]) => (
      <input key={key} type="hidden" name={key} value={value} />
    ))}
    <label htmlFor="sort" className="text-sm text-dim">
      Sort by
    </label>
    <select
      id="sort"
      name="sort"
      defaultValue={sort}
      onChange={(event) => event.currentTarget.form?.requestSubmit()}
      className="min-h-11 cursor-pointer rounded-lg border border-line bg-surface px-3 text-[15px] text-ink"
    >
      {SORTS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <noscript>
      <button type="submit" className="min-h-11 rounded-lg border border-line px-3 text-[15px] text-ink">
        Apply
      </button>
    </noscript>
  </form>
);
