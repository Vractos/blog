"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { THEME_KEY } from "@/lib/theme";

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {}
  }

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="text-muted-foreground hover:text-foreground"
    >
      <Sun strokeWidth={1.5} className="hidden dark:block" />
      <Moon strokeWidth={1.5} className="dark:hidden" />
    </Button>
  );
}
