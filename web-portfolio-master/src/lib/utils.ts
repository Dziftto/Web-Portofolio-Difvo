import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

const SKILL_CANONICAL_MAP: Record<string, string> = {
  html: "html",
  html5: "html",
  "html/css": "html",
  css: "css",
  css3: "css",
  javascript: "javascript",
  js: "javascript",
  typescript: "typescript",
  ts: "typescript",
  php: "php",
  sql: "sql",
  python: "python",
  java: "java",
  dart: "dart",
  laravel: "laravel",
  "laravel (blade)": "laravel",
  "laravel blade": "laravel",
  blade: "laravel",
  react: "react",
  "react 19": "react",
  "next.js": "nextjs",
  "next.js (app router)": "nextjs",
  nextjs: "nextjs",
  "tailwind css": "tailwind",
  tailwindcss: "tailwind",
  tailwind: "tailwind",
  vite: "vite",
  flutter: "flutter",
  flask: "flask",
  figma: "figma",
  git: "git",
  github: "git",
  supabase: "supabase",
  "supabase (storage s3)": "supabase",
  "supabase storage s3": "supabase",
  postgresql: "postgresql",
  postgres: "postgresql",
  prisma: "prisma",
  "prisma orm": "prisma",
  vitest: "vitest",
  eslint: "eslint",
  vercel: "vercel",
  postman: "postman",
  docker: "docker",
  antigravity: "antigravity",
  "rest api": "restapi",
  "restful apis": "restapi",
  mvc: "mvc",
  "ui/ux design": "uiux",
  wireframing: "wireframing",
  prototyping: "prototyping",
};

export function getCanonicalSkill(skill: string): string {
  const normalized = skill.toLowerCase().trim();
  return (
    SKILL_CANONICAL_MAP[normalized] || normalized.replace(/[^a-z0-9]/g, "")
  );
}

export function isSkillMatch(skillA: string, skillB?: string | null): boolean {
  if (!skillB) return false;
  return getCanonicalSkill(skillA) === getCanonicalSkill(skillB);
}

export function isAnySkillMatch(
  skill: string,
  skills?: string[] | null
): boolean {
  if (!skills || skills.length === 0) return false;
  return skills.some((s) => isSkillMatch(skill, s));
}
