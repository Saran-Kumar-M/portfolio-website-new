import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";
const root = document.documentElement;
const listeners = new Set<() => void>();
const read = (): Theme => (root.classList.contains("dark") ? "dark" : "light");
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

function apply(theme: Theme) {
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  try { localStorage.setItem("theme", theme); } catch {}
  listeners.forEach((l) => l());
}

export const useTheme = () => {
  const theme = useSyncExternalStore(subscribe, read);
  const toggleTheme = (event?: MouseEvent<HTMLElement>) => {
    const next: Theme = read() === "dark" ? "light" : "dark";
    const doc = document as any;
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply(next);
    const x = event?.clientX ?? innerWidth, y = event?.clientY ?? 0;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--tx", `${x}px`);
    root.style.setProperty("--ty", `${y}px`);
    root.style.setProperty("--tr", `${r}px`);
    doc.startViewTransition(() => flushSync(() => apply(next)));
  };
  return { theme, toggleTheme };
};
