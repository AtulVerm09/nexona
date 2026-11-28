// FILE: client/src/components/common/ThemeToggle.tsx
import { useMemo } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../store/theme.store";

type ThemeMode = "light" | "dark" | "system";

export default function ThemeToggle() {
  const stored = useTheme((s: any) => (s?.theme ?? s?.mode ?? "system") as ThemeMode);
  const setTheme = useTheme((s: any) => (s?.setTheme ?? s?.setMode) as ((t: ThemeMode) => void) | undefined);

  const effective: "light" | "dark" = useMemo(() => {
    const isDark = document.documentElement.classList.contains("dark");
    return isDark ? "dark" : "light";
  }, [stored]);

  const next: ThemeMode = effective === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme?.(next)}
      aria-label="Toggle theme"
      title={effective === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="relative group inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 backdrop-blur text-slate-700 shadow-sm transition-all duration-200 hover:border-indigo-300 hover:bg-slate-50 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 active:scale-95 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-indigo-500/40 dark:hover:bg-slate-800/80 dark:hover:text-indigo-400"
    >
      <span className="sr-only">Toggle theme</span>
      {effective === "dark" ? (
        <Sun className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-amber-400 transition-transform group-hover:rotate-45 duration-300" />
      ) : (
        <Moon className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-indigo-600 transition-transform group-hover:-rotate-12 duration-300" />
      )}
    </button>
  );
}
