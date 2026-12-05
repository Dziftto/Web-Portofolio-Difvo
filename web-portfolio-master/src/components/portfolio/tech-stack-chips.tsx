"use client";

import React from "react";

import { isAnySkillMatch } from "@/lib/utils";

import { TechIcon } from "./tech-icon";

interface TechStackChipsProps {
  skills: string[];
  onSkillClick?: (skill: string) => void;
  selectedSkills?: string[];
}

export function TechStackChips({
  skills,
  onSkillClick,
  selectedSkills = [],
}: TechStackChipsProps) {
  const handleSkillClick = (skill: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSkillClick?.(skill);
  };

  const renderSkill = (skill: string, key: string) => {
    const isSelected = isAnySkillMatch(skill, selectedSkills);
    return (
      <span
        key={key}
        onClick={(e) => handleSkillClick(skill, e)}
        className={`flex cursor-pointer items-center gap-x-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors select-none ${
          isSelected
            ? "scale-105 border-zinc-900 bg-zinc-900 text-white shadow-xs dark:border-white dark:bg-white dark:text-zinc-900"
            : "border-zinc-200 bg-white/50 text-zinc-700 backdrop-blur-sm hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:bg-zinc-800"
        }`}
      >
        <TechIcon
          skill={skill}
          className="h-3.5 w-3.5 shrink-0 sm:h-3.5 sm:w-3.5"
        />
        <span>{skill}</span>
        {isSelected && <span className="ml-0.5 text-[9px] opacity-70">✕</span>}
      </span>
    );
  };

  return (
    <div className="flex flex-wrap gap-2 pt-2">
      {skills.map((skill) => renderSkill(skill, skill))}
    </div>
  );
}
