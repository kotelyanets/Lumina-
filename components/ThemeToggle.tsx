"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by only rendering after mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="relative flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors opacity-0">
        <Sun className="h-5 w-5" />
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative flex h-10 w-10 items-center justify-center rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 text-foreground transition-transform duration-300 dark:scale-0 dark:opacity-0" />
      <Moon className="absolute h-5 w-5 text-foreground transition-transform duration-300 scale-0 opacity-0 dark:scale-100 dark:opacity-100" />
    </button>
  );
}
