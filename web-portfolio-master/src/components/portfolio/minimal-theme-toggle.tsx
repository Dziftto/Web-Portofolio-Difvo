"use client";

import { Moon, Sun } from "lucide-react";
import React from "react";

import { useIsClient } from "@/hooks/use-is-client";
import { useThemeTransition } from "@/hooks/use-theme-transition";

export function MinimalThemeToggle() {
  const { isDark, toggleTheme } = useThemeTransition();
  const isClient = useIsClient();

  if (!isClient) {
    return (
      <div className="h-7 w-7 rounded-lg sm:h-8 sm:w-8" aria-hidden="true" />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-neutral-600 transition-colors hover:text-neutral-950 sm:h-8 sm:w-8 dark:text-[#efe3cf]/80 dark:hover:text-white"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="inline-flex">
        {isDark ? (
          <Moon className="h-4 w-4" strokeWidth={1.75} />
        ) : (
          <Sun className="h-4 w-4" strokeWidth={1.75} />
        )}
      </span>
    </button>
  );
}
