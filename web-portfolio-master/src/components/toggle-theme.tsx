"use client";

import { useThemeTransition } from "@/hooks/use-theme-transition";

import { MoonIcon } from "./animated-icons/moon";
import { SunMediumIcon } from "./animated-icons/sun-medium";
import { Button } from "./ui/button";

export function ToggleTheme() {
  const { toggleTheme } = useThemeTransition();

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      <MoonIcon className="relative hidden after:absolute after:-inset-2 [html.dark_&]:block" />
      <SunMediumIcon className="relative hidden after:absolute after:-inset-2 [html.light_&]:block" />
      <span className="sr-only">Toggle Theme</span>
    </Button>
  );
}
