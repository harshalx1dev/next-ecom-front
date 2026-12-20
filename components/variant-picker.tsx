"use client";

import { KeyboardEvent, ReactNode, useId } from "react";
import { cn } from "@/lib/utils";
import { Color, ProductVariant, Size } from "@/types";

interface VariantPickerProps {
  variants: ProductVariant[];
  sizeId: string;
  colorId: string;
  onSizeChange: (sizeId: string) => void;
  onColorChange: (colorId: string) => void;
}

const option =
  "inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-[15px] transition-[background-color,border-color,color] duration-300 disabled:cursor-not-allowed disabled:border-dashed disabled:text-dim disabled:line-through disabled:opacity-60";

// Radio-group keyboard behaviour: one tab stop, arrows move to the next available option.
const onGroupKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
  const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
  const backward = event.key === "ArrowLeft" || event.key === "ArrowUp";
  if (!forward && !backward) return;
  const radios = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='radio']:not(:disabled)"));
  const index = radios.indexOf(document.activeElement as HTMLButtonElement);
  if (index === -1 || radios.length < 2) return;
  event.preventDefault();
  const next = radios[(index + (forward ? 1 : -1) + radios.length) % radios.length];
  next.focus();
  next.click();
};

const Group = ({
  label,
  value,
  children,
}: {
  label: string;
  value: string | undefined;
  children: ReactNode;
}) => {
  const id = useId();
  return (
    <div>
      <p id={id} className="flex items-baseline gap-2 text-[15px] text-dim">
        {label}
        {value && <span className="text-ink">{value}</span>}
      </p>
      <div role="radiogroup" aria-labelledby={id} onKeyDown={onGroupKeyDown} className="mt-2.5 flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );
};

const unique = <T extends { id: string }>(list: T[]) => list.filter((item, i) => list.findIndex((o) => o.id === item.id) === i);

export const VariantPicker = ({ variants, sizeId, colorId, onSizeChange, onColorChange }: VariantPickerProps) => {
  const sizes: Size[] = unique(variants.map((variant) => variant.size));
  const colors: Color[] = unique(variants.map((variant) => variant.color));
  const sizeStock = (id: string) =>
    variants.filter((variant) => variant.sizeId === id).reduce((sum, variant) => sum + variant.stock, 0);
  const colorStock = (id: string) =>
    variants.find((variant) => variant.sizeId === sizeId && variant.colorId === id)?.stock ?? 0;

  const selectedSize = sizes.find((size) => size.id === sizeId);
  const selectedColor = colors.find((color) => color.id === colorId);

  return (
    <div className="mt-8 space-y-6">
      <Group label="Size" value={selectedSize?.name}>
        {sizes.map((size) => {
          const soldOut = sizeStock(size.id) <= 0;
          const checked = size.id === sizeId;
          return (
            <button
              key={size.id}
              type="button"
              role="radio"
              aria-checked={checked}
              disabled={soldOut}
              tabIndex={checked ? 0 : -1}
              onClick={() => onSizeChange(size.id)}
              className={cn(
                option,
                "mono",
                checked
                  ? "border-mint bg-raised text-ink shadow-[inset_0_0_0_1px_var(--mint)]"
                  : "border-line bg-surface text-ink hover:border-ink-2"
              )}
            >
              {size.name}
              {soldOut && <span className="sr-only"> (sold out)</span>}
            </button>
          );
        })}
      </Group>

      <Group label="Colour" value={selectedColor?.name}>
        {colors.map((color) => {
          const soldOut = colorStock(color.id) <= 0;
          const checked = color.id === colorId;
          return (
            <button
              key={color.id}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={soldOut ? `${color.name} (sold out in this size)` : color.name}
              disabled={soldOut}
              tabIndex={checked ? 0 : -1}
              onClick={() => onColorChange(color.id)}
              className={cn(
                option,
                "pl-3",
                checked
                  ? "border-mint bg-raised text-ink shadow-[inset_0_0_0_1px_var(--mint)]"
                  : "border-line bg-surface text-ink hover:border-ink-2"
              )}
            >
              <span
                aria-hidden="true"
                className="size-5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgb(128_128_128/0.5)]"
                style={{ backgroundColor: color.value }}
              />
              {color.name}
            </button>
          );
        })}
      </Group>
    </div>
  );
};

export const StockLine = ({ stock }: { stock: number | undefined }) => {
  const text = stock === undefined || stock <= 0 ? "Sold out" : stock <= 5 ? `Only ${stock} left` : "In stock";
  const dot = stock === undefined || stock <= 0 ? "bg-dim" : stock <= 5 ? "bg-pending" : "bg-paid";
  return (
    <p aria-live="polite" className="mt-5 flex items-center gap-2 text-[15px] text-ink-2">
      <span aria-hidden="true" className={cn("size-2 rounded-full", dot)} />
      {text}
    </p>
  );
};
