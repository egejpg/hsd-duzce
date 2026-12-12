"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

/** Tema <html data-theme="..."> üzerinde tutulur; ilk değeri layout'taki betik atar. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isDarkNow = () => document.documentElement.dataset.theme === "dark";

export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  const dark = useSyncExternalStore(subscribe, isDarkNow, () => false);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // gizli sekme vb.
    }
  }

  const label = dark ? "Aydınlık temaya geç" : "Karanlık temaya geç";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-2 rounded-lg text-ink-soft transition hover:bg-surface hover:text-ink",
        withLabel ? "px-3 text-sm font-medium" : "w-9",
        className,
      )}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {withLabel && (dark ? "Aydınlık tema" : "Karanlık tema")}
    </button>
  );
}
