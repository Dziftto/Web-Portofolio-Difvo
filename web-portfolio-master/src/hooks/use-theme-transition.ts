"use client";

import { useTheme } from "next-themes";
import { useCallback } from "react";

export function useThemeTransition() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const isDark = resolvedTheme === "dark" || theme === "dark";

  const toggleTheme = useCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, [isDark, setTheme]);

  return {
    isDark,
    toggleTheme,
    setTheme,
    theme,
    resolvedTheme,
  };
}
