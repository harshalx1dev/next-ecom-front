// Theme preference: "light" | "dark" | "system". Stored in localStorage under "theme".
// The `.dark` class on <html> is applied before first paint by THEME_SCRIPT (see layout.tsx).

export type ThemePref = "light" | "dark" | "system";

const KEY = "theme";
const listeners = new Set<() => void>();

export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("${KEY}");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

const read = (): ThemePref => {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
};

const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

// Transitions are switched off for a frame so nothing animates between palettes.
const apply = (pref: ThemePref) => {
  const root = document.documentElement;
  const dark = pref === "dark" || (pref === "system" && prefersDark());
  root.classList.add("theme-switching");
  root.classList.toggle("dark", dark);
  root.style.colorScheme = dark ? "dark" : "light";
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
};

export const setTheme = (pref: ThemePref) => {
  try {
    if (pref === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {
    // storage can be blocked; the choice then lasts for this page view only
  }
  apply(pref);
  listeners.forEach((listener) => listener());
};

export const subscribeTheme = (callback: () => void) => {
  listeners.add(callback);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onMedia = () => {
    if (read() === "system") {
      apply("system");
      callback();
    }
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) {
      apply(read());
      callback();
    }
  };
  media.addEventListener("change", onMedia);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    media.removeEventListener("change", onMedia);
    window.removeEventListener("storage", onStorage);
  };
};

export const getThemeSnapshot = read;
export const getServerThemeSnapshot = (): ThemePref => "system";
