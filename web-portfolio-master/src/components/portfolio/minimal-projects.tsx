"use client";

import { X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { startLenis, stopLenis } from "@/hooks/use-lenis";
import { isAnySkillMatch } from "@/lib/utils";

import { TechIcon } from "./tech-icon";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  skills: string[];
  link?: string;
  github?: string;
  image?: string;
}

/** Projects shown in full before the archive fades out. */
const PREVIEW_COUNT = 5;

/** Height of the blurred peek, in pixels. */
const TEASER_HEIGHT = 176;

/** How far the trigger is lifted so it sits on top of the blurred peek. */
const TRIGGER_LIFT = 96;

/**
 * The archive reveal animates `height`, which is layout work on every frame.
 * While it runs, the two expensive paint effects are frozen: the closed-state
 * `blur(3px)` over a ~1700px panel and the `blur-[1.5px]` on every unmatched
 * project. Both are re-applied in one go once the reveal settles, so the end
 * state is byte-for-byte the same while the animation itself never repaints
 * blurred text.
 */
const REVEAL_MS = 500;

const PROJECTS: ProjectItem[] = [
  {
    title: "SatuJarak — Digital Village Service Portal",
    category: "Full-Stack Web Development",
    link: "https://satujarak.vercel.app/",
    description:
      "Village administrative portal integrating Supabase Storage (S3) with local fallback, real-time submission data queries, and customized Laravel Blade admin & service UI.",
    skills: ["Laravel", "PHP", "Supabase", "Blade", "JavaScript", "CSS"],
  },
  {
    title: "Posyandu Smart — Digital Health Recording",
    category: "Front-End Web Development",
    description:
      "Responsive Laravel Blade web interface digitizing posyandu service recording across participant registration, kader master data, reporting dashboards, and real-time client updates.",
    skills: ["Laravel Blade", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Deteksi Dini Kerusakan Jalan — UI/UX Design",
    category: "UI/UX Design",
    link: "https://www.figma.com/proto/R1TBzB3lqOBMqJWTz8TYou/TIMTAM?node-id=235-94&starting-point-node-id=235%3A94&t=5zvd8P5UqSGQIZg5-1",
    description:
      "End-to-end UI/UX design in Figma for a satellite and drone imagery-based road damage and hazard early-detection application, covering user flows, wireframes, and interactive prototypes.",
    skills: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
  },
];

interface MinimalProjectsProps {
  selectedSkills?: string[];
  onToggleSkill?: (skill: string | null) => void;
  highlightedSkill?: string | null;
  onSkillHover?: (skill: string | null) => void;
}

export function MinimalProjects({
  selectedSkills,
  onToggleSkill,
  highlightedSkill,
  onSkillHover,
}: MinimalProjectsProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  /**
   * True only for the duration of the reveal. While it is set, the archive
   * drops its blur and the filtered-out projects drop theirs, so the height
   * animation is not repainting blurred text underneath.
   */
  const [isRevealing, setIsRevealing] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    let frame = 0;
    // Reading `offsetHeight` straight after a render would force a second
    // synchronous layout on top of the one React just queued; deferring it to
    // the next frame also coalesces the bursts a ResizeObserver would deliver
    // during the reveal itself.
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = el.offsetHeight;
        setContentHeight((previous) => (previous === next ? previous : next));
      });
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  const activeSkills =
    selectedSkills ?? (highlightedSkill ? [highlightedSkill] : []);
  const handleToggle = onToggleSkill ?? onSkillHover;
  const isFiltering = activeSkills.length > 0;

  const previewProjects = PROJECTS.slice(0, PREVIEW_COUNT);
  const archiveProjects = PROJECTS.slice(PREVIEW_COUNT);

  const firstArchiveMatch = isFiltering
    ? archiveProjects.find((p) =>
        p.skills.some((s) => isAnySkillMatch(s, activeSkills))
      )
    : undefined;
  const archiveHasMatch = Boolean(firstArchiveMatch);
  const isArchiveOpen = isExpanded || archiveHasMatch;

  // The reveal is CSS-driven, so the frozen-paint window ends on whichever
  // comes first: the transition reporting it is done, or a timer derived from
  // the element's own declared duration (an environment that never paints will
  // not emit transition events at all).
  useEffect(() => {
    if (!isRevealing) return;
    const el = revealRef.current;
    if (!el) return;

    const finish = () => setIsRevealing(false);
    const onEnd = (event: TransitionEvent) => {
      if (event.target === el && event.propertyName === "height") finish();
    };

    el.addEventListener("transitionend", onEnd);
    el.addEventListener("transitioncancel", onEnd);

    // Read the duration back off the element instead of duplicating the value
    // the CSS class already declares.
    const declared = window
      .getComputedStyle(el)
      .transitionDuration.split(/,\s*/)
      .map(
        (value) => parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000)
      )
      .filter((value) => Number.isFinite(value) && value > 0);
    const longest = declared.length ? Math.max(...declared) : REVEAL_MS;
    const timer = window.setTimeout(finish, longest + 150);

    return () => {
      el.removeEventListener("transitionend", onEnd);
      el.removeEventListener("transitioncancel", onEnd);
      window.clearTimeout(timer);
    };
  }, [isRevealing]);

  const toggleArchive = () => {
    setIsExpanded((value) => !value);
    setIsRevealing(true);
  };

  const matchCount = isFiltering
    ? PROJECTS.filter((p) =>
        p.skills.some((s) => isAnySkillMatch(s, activeSkills))
      ).length
    : PROJECTS.length;

  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  // Lock Lenis scroll when modal is active
  useEffect(() => {
    if (activeModalImage) {
      stopLenis();
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setActiveModalImage(null);
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.removeEventListener("keydown", onKeyDown);
        startLenis();
      };
    }
  }, [activeModalImage]);

  const renderProject = (project: ProjectItem, isArchive = false) => {
    const hasMatch =
      activeSkills.length === 0 ||
      project.skills.some((s) => isAnySkillMatch(s, activeSkills));
    const isScrollTarget =
      isArchive && firstArchiveMatch?.title === project.title;

    return (
      <div
        key={project.title}
        data-skill-match={isScrollTarget ? "true" : undefined}
        className={`group flex flex-col gap-5 border-b border-zinc-200/80 py-8 transition-all duration-300 sm:flex-row dark:border-zinc-800/50 ${
          hasMatch
            ? "opacity-100 blur-none"
            : isRevealing
              ? "pointer-events-none opacity-25 select-none"
              : "pointer-events-none opacity-25 blur-[1.5px] select-none"
        }`}
      >
        {/* Thumbnail (Click triggers Modal) */}
        {project.image ? (
          <button
            type="button"
            onClick={() =>
              setActiveModalImage({
                src: project.image!,
                title: project.title,
              })
            }
            className="group/thumb relative aspect-video w-full shrink-0 cursor-pointer overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-100 text-left focus:outline-hidden sm:w-48 dark:border-zinc-700/50 dark:bg-zinc-800/50"
            aria-label={`Preview ${project.title}`}
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-all group-hover/thumb:opacity-100">
              <svg
                className="h-5 w-5 text-white drop-shadow-md"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                />
              </svg>
            </div>
          </button>
        ) : (
          <div
            className="relative flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-100/80 px-4 text-center [background-image:repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.03)_10px,rgba(0,0,0,0.03)_20px)] select-none sm:w-48 dark:border-zinc-800/80 dark:bg-zinc-900/80 dark:[background-image:repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)]"
            title={project.category}
          >
            <span className="rounded border border-zinc-300/80 bg-white/70 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-zinc-600 uppercase backdrop-blur-[1px] dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-300">
              {project.category}
            </span>
          </div>
        )}

        {/* Content */}
        <div className="flex w-full min-w-0 flex-col justify-center">
          {/* Category */}
          <div className="mb-1 flex items-center">
            <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
              {project.category}
            </span>
          </div>

          {/* Title */}
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-1.5 inline-flex items-center gap-1.5 text-base font-semibold text-zinc-900 transition-colors hover:text-black sm:text-lg dark:text-zinc-100 dark:hover:text-white"
            >
              <span>{project.title}</span>
              <span
                aria-hidden="true"
                className="inline-block transform text-zinc-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-zinc-900 dark:group-hover:text-white"
              >
                ↗
              </span>
            </a>
          ) : (
            <h3 className="mb-1.5 text-base font-semibold text-zinc-900 sm:text-lg dark:text-zinc-100">
              {project.title}
            </h3>
          )}

          {/* Description (Line-clamp, readable size matching bio) */}
          <p className="line-clamp-2 text-[11px] leading-[1.65] text-zinc-500 sm:text-xs dark:text-zinc-400">
            {project.description}
          </p>

          {/* Skills with Icons & Button styling matching Skills section */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
            {project.skills.map((skill) => {
              const isSelected = isAnySkillMatch(skill, activeSkills);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggle?.(skill);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] tracking-tight transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xs active:translate-y-0 ${
                    isSelected
                      ? "border-gray-950 bg-gray-950 text-white shadow-xs dark:border-white dark:bg-white dark:text-gray-950"
                      : activeSkills.length > 0
                        ? "border-gray-200/50 bg-white/40 text-gray-400 opacity-50 dark:border-zinc-800/50 dark:bg-zinc-900/40 dark:text-zinc-500"
                        : "border-gray-200/80 bg-white/90 text-gray-700 shadow-2xs hover:border-gray-300 hover:text-gray-950 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  }`}
                >
                  <TechIcon skill={skill} className="h-3 w-3 shrink-0" />
                  <span>{skill}</span>
                  {isSelected && (
                    <span className="ml-0.5 text-[9px] opacity-70">✕</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects">
      <div className="mb-3 flex items-baseline justify-between gap-4 sm:mb-4">
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-2xl dark:text-zinc-100">
            Projects
          </h2>
          {activeSkills.length > 0 && (
            <span className="font-mono text-xs text-gray-400 dark:text-zinc-500">
              ({matchCount} of {PROJECTS.length} matched)
            </span>
          )}
        </div>

        {activeSkills.length > 0 && (
          <button
            type="button"
            onClick={() => handleToggle?.(null)}
            className="cursor-pointer font-mono text-xs text-gray-500 transition-colors hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Clear filters ({activeSkills.length}) ✕
          </button>
        )}
      </div>

      {/* Interactive Filter Pills connected to Skills */}
      {activeSkills.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-1.5 sm:mb-6">
          {activeSkills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-900 bg-zinc-900 px-3 py-1 font-mono text-xs font-medium text-white dark:border-white dark:bg-white dark:text-zinc-900"
            >
              <span>{skill}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggle?.(skill);
                }}
                className="cursor-pointer opacity-70 hover:opacity-100"
                aria-label={`Remove filter ${skill}`}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      )}

      {/* List Container: flex flex-col gap-y-0 */}
      <div className="flex flex-col gap-y-0 border-t border-zinc-200/80 dark:border-zinc-800/50">
        {previewProjects.map((project) => renderProject(project))}

        {archiveProjects.length > 0 && (
          <div className="relative" style={{ overflowAnchor: "none" }}>
            {/* The archive: clipped, blurred and faded while closed */}
            <div
              style={{
                height: isArchiveOpen ? contentHeight || "auto" : TEASER_HEIGHT,
                filter: isArchiveOpen || isRevealing ? "blur(0px)" : "blur(3px)",
                opacity: isArchiveOpen ? 1 : 0.55,
                overflowAnchor: "none",
              }}
              className="overflow-hidden transition-[height,filter,opacity] duration-[500ms] ease-in-out"
              ref={revealRef}
            >
              <div
                ref={contentRef}
                inert={!isArchiveOpen}
                aria-hidden={!isArchiveOpen}
                className={
                  isArchiveOpen
                    ? "flex flex-col gap-y-0"
                    : "flex flex-col gap-y-0 [mask-image:linear-gradient(to_bottom,black_15%,transparent_92%)] select-none"
                }
              >
                {archiveProjects.map((project) => renderProject(project, true))}
              </div>
            </div>

            {/* Trigger rides down with the archive as it opens */}
            {!isFiltering && (
              <div
                style={{
                  transform: isArchiveOpen
                    ? "translateY(0px)"
                    : `translateY(-${TRIGGER_LIFT}px)`,
                }}
                className="relative z-10 flex flex-col items-center gap-1.5 pt-6 pb-10 transition-transform duration-[1200ms] ease-in-out sm:pb-12"
              >
                <button
                  type="button"
                  onClick={toggleArchive}
                  aria-expanded={isExpanded}
                  aria-label={
                    isExpanded
                      ? "Show fewer projects"
                      : `Show all ${PROJECTS.length} projects`
                  }
                  className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 bg-white/90 px-4 py-2 font-mono text-[11px] tracking-tight text-gray-600 backdrop-blur-sm transition-colors hover:border-gray-400 hover:text-gray-950 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-zinc-100"
                >
                  {isExpanded
                    ? "Show less"
                    : `Show all ${PROJECTS.length} projects`}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-y-0.5"
                  >
                    {isExpanded ? "↑" : "↓"}
                  </span>
                </button>

                {!isExpanded && (
                  <p className="font-mono text-[10px] text-gray-400 dark:text-zinc-500">
                    {PROJECTS.length - PREVIEW_COUNT} more in the archive
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. The Modal Component (For Full Image) */}
      {typeof document !== "undefined" &&
        activeModalImage &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/80 p-4 backdrop-blur-sm duration-200 fade-in sm:p-8"
            onClick={() => setActiveModalImage(null)}
          >
            <div
              className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-xl bg-zinc-900 shadow-2xl ring-1 ring-white/10 sm:aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-black/50 p-2 text-white backdrop-blur-md transition-colors hover:bg-black"
                aria-label="Close image modal"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeModalImage.src}
                alt={activeModalImage.title}
                className="h-full w-full object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
