"use client";

import { ArrowUpRight, Command, X } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { PROJECTS } from "@/features/profile/data/projects";
import { useIsClient } from "@/hooks/use-is-client";
import { cn } from "@/lib/utils";

import { type ProjectDetail, ProjectDetailModal } from "./project-detail-modal";

interface WorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WorksModal({ isOpen, onClose }: WorksModalProps) {
  const mounted = useIsClient();
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectDetail | null>(
    null
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const allTags = [
    "All",
    "Figma",
    "Laravel",
    "Blade",
    "JavaScript",
    "PHP",
    "Supabase",
    "CSS",
  ];

  const filteredProjects =
    selectedTag === "All"
      ? PROJECTS
      : PROJECTS.filter((p) =>
          p.skills.some((skill) =>
            skill.toLowerCase().includes(selectedTag.toLowerCase())
          )
        );

  const modalContent = (
    <>
      <div
        className="fixed inset-0 z-[999] flex animate-fade-in items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
        onClick={onClose}
      >
        <div
          className="relative flex max-h-[88vh] w-full max-w-3xl flex-col border border-zinc-300 bg-white shadow-2xl transition-colors dark:border-zinc-700 dark:bg-zinc-950"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Architectural Crosshairs */}
          <span className="absolute -top-2 -left-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
            +
          </span>
          <span className="absolute -top-2 -right-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
            +
          </span>
          <span className="absolute -bottom-2 -left-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
            +
          </span>
          <span className="absolute -right-2 -bottom-2 font-mono text-xs text-zinc-400 select-none dark:text-zinc-600">
            +
          </span>

          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-5 py-3 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#FF5500]">
                INDEX.ARCHIVE {"//"}
              </span>
              <span className="font-semibold text-zinc-800 uppercase dark:text-zinc-200">
                COMPLETE WORK REGISTRY
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex cursor-pointer items-center gap-1.5 border border-zinc-300 bg-white px-2.5 py-1 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950"
            >
              <Command className="h-3 w-3 opacity-70" />
              <span>ESC</span>
              <X className="h-3 w-3" />
            </button>
          </div>

          {/* Header & Filter Row */}
          <div className="border-b border-zinc-200 p-5 sm:p-6 dark:border-zinc-800">
            <div className="mb-4 space-y-1">
              <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                Projects Archive
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                UI/UX design prototypes and front-end web applications.
              </p>
            </div>

            {/* Sharp Tag Filters */}
            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={cn(
                    "cursor-pointer border px-3 py-1 text-xs font-medium transition-all",
                    selectedTag === tag
                      ? "border-zinc-950 bg-zinc-950 text-white dark:border-white dark:bg-white dark:text-zinc-950"
                      : "border-zinc-300 bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Projects List Container with Sharp Borders */}
          <div className="custom-scrollbar divide-y divide-zinc-200 overflow-y-auto p-5 sm:p-6 dark:divide-zinc-800">
            {filteredProjects.map((project, idx) => {
              const formattedIdx = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
              return (
                <div
                  key={project.id}
                  onClick={() => setActiveProject(project as ProjectDetail)}
                  className="group flex cursor-pointer flex-col items-start justify-between gap-4 py-4 transition-colors hover:bg-zinc-50/80 sm:flex-row sm:items-center sm:px-3 dark:hover:bg-zinc-900/50"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-[#FF5500]">
                      #{formattedIdx}
                    </span>

                    {project.logo && (
                      <div className="relative size-12 shrink-0 overflow-hidden border border-zinc-300 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-900">
                        <Image
                          src={project.logo}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-zinc-950 transition-colors group-hover:text-[#FF5500] dark:text-white">
                          {project.title}
                        </h3>
                        {project.period?.start && (
                          <span className="border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                            {project.period.start}
                          </span>
                        )}
                      </div>
                      <p className="line-clamp-2 text-xs text-zinc-600 dark:text-zinc-400">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1.5 font-mono">
                        {project.skills.map((skill) => (
                          <span
                            key={skill}
                            className="border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1 border border-zinc-300 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-zinc-800 transition-colors group-hover:border-[#FF5500] group-hover:bg-[#FF5500] group-hover:text-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                    <span>SPECS</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Project Detail Pop up */}
      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          isOpen={true}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );

  return createPortal(modalContent, document.body);
}
