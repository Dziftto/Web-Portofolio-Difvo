"use client";

import { ArrowLeft, Github, Globe, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { MinimalFooter } from "@/components/portfolio/minimal-footer";
import { MinimalOpenSource } from "@/components/portfolio/minimal-open-source";
import { useTab } from "@/components/portfolio/tab-provider";
import { OPEN_SOURCE_CONTRIBUTIONS } from "@/features/profile/data/open-source-projects";
import { startLenis, stopLenis } from "@/hooks/use-lenis";

import type { ProjectCardData } from "./project-card";
import { ProjectCard } from "./project-card";
import { ALL_WORK_PROJECTS } from "./project-data";

type WorkSubTab = "projects" | "open-source";

export function MinimalWork() {
  const { setActiveTab, setProfileSection } = useTab();
  const [activeSubTab, setActiveSubTab] = useState<WorkSubTab>("projects");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCardData | null>(null);
  const modalContentRef = React.useRef<HTMLDivElement>(null);
  const hasOpenSource = OPEN_SOURCE_CONTRIBUTIONS.length > 0;

  useEffect(() => {
    if (!selectedProject) return;

    stopLenis();
    const prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      startLenis();
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [selectedProject]);

  return (
    <div className="mx-auto w-full max-w-[680px] px-4 pt-8 sm:px-6 sm:pt-10">
      {/* Back button to return to home */}
      <div className="mb-4">
        <button
          type="button"
          onClick={() => {
            setProfileSection("projects");
            setActiveTab("profile");
          }}
          className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-light text-neutral-400 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>back to home</span>
        </button>
      </div>

      {/* Header section with title and optional sub-filter switcher */}
      <section className="mb-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl dark:text-zinc-100">
              Selected Projects
            </h1>
            <p className="mt-1 text-xs font-light tracking-[-0.01em] text-zinc-500 sm:text-[13px] dark:text-zinc-400">
              {activeSubTab === "projects"
                ? `UI/UX design & web application projects (${ALL_WORK_PROJECTS.length}).`
                : "Open source contributions."}
            </p>
          </div>

          {hasOpenSource && (
            <div className="inline-flex shrink-0 items-center rounded-full border border-gray-200/90 bg-white/80 p-1 shadow-2xs backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80">
              <button
                type="button"
                onClick={() => setActiveSubTab("projects")}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeSubTab === "projects"
                    ? "text-white dark:text-zinc-950"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {activeSubTab === "projects" && (
                  <motion.div
                    layoutId="work-active-pill"
                    className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-white"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10">projects</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSubTab("open-source")}
                className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeSubTab === "open-source"
                    ? "text-white dark:text-zinc-950"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {activeSubTab === "open-source" && (
                  <motion.div
                    layoutId="work-active-pill"
                    className="absolute inset-0 rounded-full bg-zinc-950 dark:bg-white"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative z-10">open source</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Sub-tab Body Content */}
      <section className="pb-12 sm:pb-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSubTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                opacity: { duration: 0.35, ease: "easeOut" },
                y: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            exit={{
              opacity: 0,
              y: 0,
              transition: { duration: 0.15, ease: "easeOut" },
            }}
          >
            {activeSubTab === "projects" || !hasOpenSource ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {ALL_WORK_PROJECTS.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelectProject={(proj) => setSelectedProject(proj)}
                  />
                ))}
              </div>
            ) : (
              <MinimalOpenSource hideHeader />
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Project Detail Modal with Full Page Blur and Natural Vertical Layout */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6"
                onClick={() => setSelectedProject(null)}
                onWheel={(e) => {
                  if (modalContentRef.current) {
                    modalContentRef.current.scrollTop += e.deltaY;
                  }
                }}
              >
                {/* Backdrop with page blur */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="fixed inset-0 bg-black/60 backdrop-blur-md dark:bg-black/80"
                />

                {/* Compact Modal Dialog Box */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-10 flex max-h-[85vh] w-full max-w-[440px] flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xl sm:rounded-3xl dark:border-zinc-800 dark:bg-[#121214]"
                >
                  {/* Header Image */}
                  {selectedProject.image ? (
                    <div className="relative w-full shrink-0 overflow-hidden border-b border-zinc-100 bg-zinc-50 dark:border-zinc-800/80 dark:bg-zinc-900">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="block h-auto w-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="absolute top-2.5 right-2.5 z-20 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80"
                        aria-label="Close details"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex shrink-0 items-center justify-between border-b border-zinc-100 px-5 pt-3.5 pb-2.5 dark:border-zinc-800/80">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-medium tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                          {selectedProject.category}
                        </span>
                        {selectedProject.status && (
                          <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                            {selectedProject.status}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-100"
                        aria-label="Close details"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {/* Scrollable details body */}
                  <div
                    ref={modalContentRef}
                    className="custom-scrollbar flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5"
                  >
                    {/* Category & Status badge when image exists */}
                    {selectedProject.image && (
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                          {selectedProject.category}
                        </span>
                        {selectedProject.status && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                            {selectedProject.status}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Title */}
                    <h2 className="font-sans text-lg font-bold tracking-tight text-zinc-900 sm:text-xl dark:text-[#efe3cf]">
                      {selectedProject.title}
                    </h2>

                    {/* Description */}
                    <p className="mt-2 text-xs leading-relaxed font-light tracking-[-0.01em] text-zinc-600 sm:text-[13px] dark:text-[#efe3cf]">
                      {selectedProject.description}
                    </p>

                    {/* Key Highlights / Features */}
                    {selectedProject.highlights &&
                      selectedProject.highlights.length > 0 && (
                        <div className="mt-3.5 rounded-xl border border-zinc-100 bg-zinc-50/70 p-3 dark:border-zinc-800/60 dark:bg-zinc-900/50">
                          <p className="font-mono text-[10px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-[#a39482]">
                            Key Highlights
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {selectedProject.highlights.map((highlight, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs font-light tracking-[-0.01em] text-zinc-600 dark:text-[#efe3cf]"
                              >
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-[#a39482]" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                    {/* Tech Stack Pills */}
                    <div className="mt-4">
                      <p className="mb-2 font-mono text-[10px] font-semibold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                        Technologies &amp; Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-zinc-200/80 bg-zinc-100/70 px-2 py-0.5 font-mono text-[10px] text-zinc-700 sm:text-[11px] dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="flex shrink-0 items-center justify-between border-t border-zinc-100 bg-zinc-50/50 px-4 py-2.5 sm:px-5 dark:border-zinc-800/70 dark:bg-zinc-900/40">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      Close
                    </button>

                    <div className="flex items-center gap-2">
                      {selectedProject.github && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {selectedProject.link &&
                      selectedProject.link !== "#" &&
                      selectedProject.link.startsWith("http") ? (
                        <a
                          href={selectedProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>
                            {selectedProject.link.includes("figma.com")
                              ? "View Prototype"
                              : "Visit Site"}
                          </span>
                        </a>
                      ) : (
                        <a
                          href={`mailto:difvoerza@gmail.com?subject=Inquiry:%20${encodeURIComponent(selectedProject.title)}`}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                        >
                          <span>Inquire</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}

      <MinimalFooter compact />
    </div>
  );
}
