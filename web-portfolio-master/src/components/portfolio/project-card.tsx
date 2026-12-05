"use client";

import { Github, Globe, Layers } from "lucide-react";
import React, { useRef, useState } from "react";

export interface ProjectCardData {
  id: string;
  title: string;
  category: string;
  status?: string;
  statusType?: "emerald" | "blue" | "zinc";
  description: string;
  skills: string[];
  link?: string;
  github?: string;
  image?: string;
  theme?: "teal" | "indigo" | "emerald" | "purple" | "enterprise";
  highlights?: string[];
}

interface ProjectCardProps {
  project: ProjectCardData;
  onOpenModal?: (image: { src: string; title: string }) => void;
  onSelectProject?: (project: ProjectCardData) => void;
}

export function ProjectCard({
  project,
  onOpenModal,
  onSelectProject,
}: ProjectCardProps) {
  const hasExternalLink = Boolean(
    project.link && project.link !== "#" && project.link.startsWith("http")
  );

  const cardRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isActionHovered, setIsActionHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleCardClick = () => {
    if (onSelectProject) {
      onSelectProject(project);
    } else if (hasExternalLink) {
      window.open(project.link, "_blank", "noopener,noreferrer");
    } else if (project.image && onOpenModal) {
      onOpenModal({ src: project.image, title: project.title });
    } else {
      // Inquire / collaboration for projects without public URLs yet
      window.location.href = `mailto:difvoerza@gmail.com?subject=Inquiry:%20${encodeURIComponent(project.title)}`;
    }
  };

  const getPillText = () => {
    if (onSelectProject) return "view details";
    if (hasExternalLink) return "view project";
    if (project.image) return "view image";
    return "ask more";
  };

  const getThemeGradient = () => {
    switch (project.theme) {
      case "teal":
        return "bg-gradient-to-br from-cyan-400 via-teal-300 to-emerald-400 dark:from-[#06b6d4] dark:via-[#0d9488] dark:to-[#10b981]";
      case "indigo":
        return "bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 dark:from-[#3b82f6] dark:via-[#6366f1] dark:to-[#8b5cf6]";
      case "emerald":
        return "bg-gradient-to-br from-emerald-400 via-teal-300 to-lime-300 dark:from-[#10b981] dark:via-[#059669] dark:to-[#65a30d]";
      case "purple":
        return "bg-gradient-to-br from-fuchsia-500 via-purple-500 to-pink-500 dark:from-[#d946ef] dark:via-[#a855f7] dark:to-[#ec4899]";
      case "enterprise":
      default:
        return "bg-gradient-to-br from-sky-400 via-blue-400 to-indigo-400 dark:from-[#0284c7] dark:via-[#2563eb] dark:to-[#4f46e5]";
    }
  };

  return (
    <article
      ref={cardRef}
      onClick={handleCardClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsActionHovered(false);
      }}
      onMouseMove={handleMouseMove}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/80 p-3.5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg sm:rounded-3xl sm:p-4.5 dark:border-zinc-800/90 dark:bg-zinc-900/60 dark:hover:border-zinc-700/90 dark:hover:shadow-black/60 ${
        isActionHovered ? "cursor-default" : "cursor-none"
      }`}
    >
      {/* Dynamic Cursor-Follower Pill (Spans entire card area, replaces default cursor) */}
      <div
        className="pointer-events-none absolute z-40 transition-opacity duration-150 ease-out"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          transform: "translate(-50%, -50%)",
          opacity: isHovered && !isActionHovered ? 1 : 0,
        }}
      >
        <div className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-2.5 py-0.5 font-sans text-[11px] font-medium whitespace-nowrap text-white shadow-xl ring-1 ring-white/10 backdrop-blur-md dark:bg-white dark:text-zinc-900 dark:ring-black/10">
          <span>{getPillText()}</span>
          <span className="text-[10px] leading-none select-none">↗</span>
        </div>
      </div>

      {/* Top Media Preview Container */}
      <div className="relative mb-3.5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100 [background-image:radial-gradient(rgba(0,0,0,0.13)_1.25px,transparent_1.25px)] [background-size:16px_16px] sm:rounded-2xl dark:border-zinc-800 dark:bg-[#121214] dark:[background-image:radial-gradient(rgba(255,255,255,0.15)_1.25px,transparent_1.25px)]">
        {/* Color Gradient Overlay (Appears on hover with brand colors) */}
        <div
          className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 ${getThemeGradient()}`}
        />

        {/* Unclipped Image Showcase (100% visible, fully contained, elevated on hover) */}
        {project.image ? (
          <div className="relative z-10 flex h-full w-full items-center justify-center p-3 sm:p-4">
            <div className="relative flex h-full w-full items-center justify-center transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105">
              <img
                src={project.image}
                alt={project.title}
                className="max-h-full max-w-full rounded-md border border-black/15 object-contain shadow-md transition-shadow duration-500 group-hover:shadow-2xl sm:rounded-lg dark:border-white/15"
                loading="lazy"
              />
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex h-full w-full items-center justify-center p-3 sm:p-4">
            <div className="relative flex h-full w-full max-w-[92%] flex-col overflow-hidden rounded-lg border border-zinc-200/80 bg-white/95 p-3 shadow-md transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105 dark:border-zinc-700/80 dark:bg-zinc-950/90 dark:shadow-xl">
              <div className="flex items-center gap-1.5 border-b border-zinc-200/80 pb-2 dark:border-zinc-800">
                <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                <span className="ml-1.5 truncate font-mono text-[9px] font-medium tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                  {project.category}
                </span>
              </div>
              <div className="my-auto flex flex-col items-center justify-center p-2 text-center">
                <Layers className="mb-1.5 h-5 w-5 text-zinc-400 dark:text-zinc-500" />
                <p className="font-mono text-[11px] font-semibold text-zinc-800 dark:text-zinc-200">
                  {project.title}
                </p>
                {project.status && (
                  <p className="mt-0.5 font-mono text-[9px] text-zinc-400 dark:text-zinc-500">
                    {project.status}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="text-base font-bold tracking-tight text-zinc-900 transition-colors sm:text-lg dark:text-[#efe3cf] dark:group-hover:text-white">
            {hasExternalLink ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="hover:underline"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>

          {/* Subtitle / Category */}
          <p className="mt-0.5 font-mono text-[11px] tracking-wider text-zinc-400 uppercase dark:text-[#a39482]">
            {project.category}
          </p>

          {/* Description */}
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-[#efe3cf]">
            {project.description}
          </p>
        </div>

        {/* Footer: Tech Stack Pills & Action Links */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/70">
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {project.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-zinc-200/70 bg-zinc-100/70 px-1.5 py-0.5 font-mono text-[10px] text-zinc-700 sm:text-[11px] dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-300"
              >
                {skill}
              </span>
            ))}
            {project.skills.length > 4 && (
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                +{project.skills.length - 4}
              </span>
            )}
          </div>

          <div
            className="flex shrink-0 items-center gap-1 text-zinc-400 dark:text-zinc-500"
            onMouseEnter={() => setIsActionHovered(true)}
            onMouseLeave={() => setIsActionHovered(false)}
          >
            {hasExternalLink && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="cursor-pointer rounded-md p-1 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                aria-label={`Visit live site of ${project.title}`}
                title="Visit live site"
              >
                <Globe className="h-4 w-4" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="cursor-pointer rounded-md p-1 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
                aria-label={`GitHub repository of ${project.title}`}
                title="Source code on GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
