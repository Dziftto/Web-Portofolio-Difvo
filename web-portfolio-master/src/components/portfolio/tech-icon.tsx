"use client";

import {
  Blocks,
  Braces,
  Database,
  Frame,
  Layers,
  type LucideIcon,
  Palette,
  Sparkles,
} from "lucide-react";

import { cn, getCanonicalSkill } from "@/lib/utils";

import { BRAND_ICON_PATHS } from "./tech-icon-paths";

const CONCEPT_ICONS: Record<string, LucideIcon> = {
  sql: Database,
  restapi: Braces,
  mvc: Blocks,
  antigravity: Sparkles,
  uiux: Palette,
  wireframing: Frame,
  prototyping: Layers,
};

interface TechIconProps {
  /** Skill label as written in the UI; resolved through the canonical map. */
  skill: string;
  className?: string;
  style?: React.CSSProperties;
}

export const SKILL_BRAND_COLORS: Record<
  string,
  { light: string; dark?: string }
> = {
  html: { light: "#E34F26" },
  css: { light: "#663399", dark: "#9D7CD8" },
  javascript: { light: "#EAB308", dark: "#F7DF1E" },
  typescript: { light: "#3178C6" },
  php: { light: "#777BB4" },
  sql: { light: "#336791", dark: "#4E88B5" },
  python: { light: "#3776AB", dark: "#4B8BBE" },
  java: { light: "#EA2D2E", dark: "#FF5722" },
  dart: { light: "#0175C2", dark: "#40C4FF" },
  laravel: { light: "#FF2D20" },
  react: { light: "#087ea4", dark: "#61DAFB" },
  nextjs: { light: "#000000", dark: "#FFFFFF" },
  tailwind: { light: "#06B6D4" },
  vite: { light: "#646CFF", dark: "#BD34FE" },
  flutter: { light: "#02569B", dark: "#47C5FB" },
  flask: { light: "#000000", dark: "#FFFFFF" },
  figma: { light: "#F24E1E" },
  git: { light: "#F05032" },
  supabase: { light: "#3ECF8E" },
  postgresql: { light: "#4169E1", dark: "#60A5FA" },
  prisma: { light: "#2D3748", dark: "#E2E8F0" },
  vitest: { light: "#6E9F18", dark: "#A3E635" },
  eslint: { light: "#4B32C3", dark: "#818CF8" },
  vercel: { light: "#000000", dark: "#FFFFFF" },
  postman: { light: "#FF6C37" },
  docker: { light: "#1D63ED", dark: "#2496ED" },
  antigravity: { light: "#4285F4", dark: "#8AB4F8" },
  restapi: { light: "#059669", dark: "#34D399" },
  mvc: { light: "#7C3AED", dark: "#A78BFA" },
  uiux: { light: "#EC4899", dark: "#F472B6" },
};

/**
 * Small tech logo shown inside a skill item. By default monochrome gray,
 * transitions to authentic brand color on skill hover.
 * Renders nothing for labels without a mapping.
 */
export function TechIcon({ skill, className, style }: TechIconProps) {
  const key = getCanonicalSkill(skill);
  const brand = SKILL_BRAND_COLORS[key];
  const combinedStyle: React.CSSProperties = {
    ...(brand
      ? {
          "--brand-color": brand.light,
          "--brand-color-dark": brand.dark ?? brand.light,
        }
      : {}),
    ...style,
  };

  const classes = cn(
    "h-3 w-3 shrink-0 transition-colors duration-200 sm:h-[11px] sm:w-[11px]",
    brand &&
      "group-hover/skill:text-[var(--brand-color)] dark:group-hover/skill:text-[var(--brand-color-dark)]",
    className
  );

  const path = BRAND_ICON_PATHS[key];
  if (path) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={classes}
        style={combinedStyle}
        aria-hidden="true"
        focusable="false"
      >
        <path d={path} fill="currentColor" />
      </svg>
    );
  }

  const Icon = CONCEPT_ICONS[key];
  if (!Icon) return null;

  return (
    <Icon
      className={classes}
      style={combinedStyle}
      aria-hidden="true"
      focusable="false"
      strokeWidth={2.25}
    />
  );
}
