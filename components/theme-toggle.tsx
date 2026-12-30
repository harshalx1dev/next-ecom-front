"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { onRadioKeyDown } from "@/lib/radio-keys";
import {
  getServerThemeSnapshot,
  getThemeSnapshot,
  setTheme,
  subscribeTheme,
  ThemePref,
} from "@/lib/theme";

const order: ThemePref[] = ["system", "light", "dark"];
const labels: Record<ThemePref, string> = { system: "System", light: "Light", dark: "Dark" };
const icons = { system: Monitor, light: Sun, dark: Moon } as const;

const useThemePref = () => useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

/** One icon button that cycles system, light, dark. Used in the nav. */
export const ThemeToggle = ({ className }: { className?: string }) => {
  const pref = useThemePref();
  const next = order[(order.indexOf(pref) + 1) % order.length];
  const Icon = icons[pref];

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Theme: ${labels[pref].toLowerCase()}. Switch to ${labels[next].toLowerCase()}`}
      className={cn(
        "grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-raised",
        className
      )}
    >
      <Icon aria-hidden="true" size={20} strokeWidth={1.7} />
    </button>
  );
};

/** Three-way segmented control. Used in the footer and the mobile menu. */
export const ThemeSegmented = ({ className, iconOnly }: { className?: string; iconOnly?: boolean }) => {
  const pref = useThemePref();

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      onKeyDown={onRadioKeyDown}
      className={cn("inline-flex rounded-full border border-line bg-surface p-1", className)}
    >
      {order.map((value) => {
        const Icon = icons[value];
        const selected = pref === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => setTheme(value)}
            aria-label={iconOnly ? labels[value] : undefined}
            className={cn(
              "flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium" + (iconOnly ? " min-w-11 justify-center !px-0" : "") + " transition-[background-color,color] duration-300",
              selected ? "bg-ink text-ground" : "text-ink-2 hover:text-ink"
            )}
          >
            <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
            {!iconOnly && labels[value]}
          </button>
        );
      })}
    </div>
  );
};
