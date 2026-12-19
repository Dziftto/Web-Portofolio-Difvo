"use client";

import React, { useState } from "react";

import { cn } from "@/lib/utils";

import { TechIcon } from "./tech-icon";

interface SkillCategory {
  category: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "PHP",
      "SQL",
      "Python",
      "Java",
      "Dart",
    ],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      "Laravel (Blade)",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Prisma ORM",
      "Vite",
      "Flutter",
      "Flask",
    ],
  },
  {
    category: "Dev Tools & Cloud",
    skills: [
      "Figma",
      "Git",
      "PostgreSQL",
      "Supabase (Storage S3)",
      "Vercel",
      "Vitest",
      "ESLint",
      "Postman",
      "Docker",
      "Antigravity",
    ],
  },
  {
    category: "UI/UX & Architecture",
    skills: [
      "UI/UX Design",
      "Wireframing",
      "Prototyping",
      "REST API",
      "MVC",
    ],
  },
];

const CATEGORIES = ["All", ...SKILL_CATEGORIES.map((c) => c.category)];

const CATEGORY_DOT_COLORS: Record<string, string> = {
  Languages: "text-blue-500 dark:text-blue-400",
  "Frameworks & Libraries": "text-cyan-500 dark:text-cyan-400",
  "Developer Tools & Cloud": "text-amber-500 dark:text-amber-400",
  "UI/UX & Architecture": "text-fuchsia-500 dark:text-fuchsia-400",
};

const SKILL_CATEGORY_MAP: Record<string, string> = {};
for (const cat of SKILL_CATEGORIES) {
  for (const s of cat.skills) {
    if (!SKILL_CATEGORY_MAP[s]) {
      SKILL_CATEGORY_MAP[s] = cat.category;
    }
  }
}

interface MinimalSkillsProps {
  hideHeader?: boolean;
}

export function MinimalSkills({ hideHeader = false }: MinimalSkillsProps = {}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const displayedSkills =
    activeCategory === "All"
      ? Array.from(new Set(SKILL_CATEGORIES.flatMap((c) => c.skills)))
      : (SKILL_CATEGORIES.find((c) => c.category === activeCategory)?.skills ??
        []);

  return (
    <section id="skills">
      {!hideHeader && (
        <div className="mb-2 flex h-5 items-center justify-between sm:mb-2.5">
          <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
            what I build with
          </h2>
        </div>
      )}

      <div className="mb-2.5 no-scrollbar flex flex-wrap items-center gap-1 overflow-x-auto sm:mb-3 sm:flex-nowrap">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 cursor-pointer rounded-md px-1.5 py-0.5 text-[10.5px] font-medium transition-all duration-150 sm:px-2 sm:py-0.5 sm:text-[11px] ${isActive
                  ? "bg-[#b4532a] font-semibold text-white shadow-xs dark:bg-[#c0602f]"
                  : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200"
                }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs leading-relaxed font-light tracking-[-0.01em] text-neutral-800 dark:text-zinc-200">
        {displayedSkills.map((skill, index) => {
          const category =
            activeCategory === "All"
              ? SKILL_CATEGORY_MAP[skill]
              : activeCategory;
          const dotColorClass =
            (category && CATEGORY_DOT_COLORS[category]) ||
            "text-neutral-400 dark:text-neutral-400";

          return (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span className="group/skill inline-flex cursor-default items-center gap-1 font-medium transition-colors hover:text-black dark:hover:text-white">
                <span>{skill}</span>
                <TechIcon
                  skill={skill}
                  className="h-3 w-3 text-neutral-500 sm:h-[11px] sm:w-[11px] dark:text-neutral-400"
                />
              </span>
              {index < displayedSkills.length - 1 && (
                <span
                  className={cn(
                    "text-[11px] font-bold transition-colors select-none",
                    dotColorClass
                  )}
                  aria-hidden="true"
                >
                  •
                </span>
              )}
            </span>
          );
        })}
      </div>
    </section>
  );
}
