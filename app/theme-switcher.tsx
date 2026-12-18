"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

type Theme = "system" | "light" | "dark";

const themes: Theme[] = ["system", "light", "dark"];
const listeners = new Set<() => void>();

function readTheme(): Theme {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : "system";
  } catch {
    return "system";
  }
}

function applyTheme(theme: Theme) {
  if (theme === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", theme);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "system" as Theme);

  // React's dev Strict Mode remount clears the attribute set by the inline script.
  useLayoutEffect(() => applyTheme(readTheme()), []);

  function select(next: Theme) {
    try {
      if (next === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {}
    applyTheme(next);
    listeners.forEach((l) => l());
  }

  return (
    <div role="group" aria-label="Theme" className="flex gap-3">
      {themes.map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={theme === t}
          onClick={() => select(t)}
          className="capitalize transition-colors hover:text-foreground aria-pressed:text-foreground"
        >
          {t}
        </button>
      ))}
    </div>
  );
}
