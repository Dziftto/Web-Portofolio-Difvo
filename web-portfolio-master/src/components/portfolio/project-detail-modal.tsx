"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

export interface ProjectDetail {
  id: string;
  title: string;
  category?: string;
  badge?: string;
  image?: string;
  logo?: string;
  link?: string;
  github?: string;
  period?: { start: string; end?: string } | string;
  skills: string[];
  description: string;
  highlights?: string[];
}

interface ProjectDetailModalProps {
  project: ProjectDetail | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenContact?: () => void;
}

const emptySubscribe = () => () => {};

function periodText(project: ProjectDetail): string {
  if (typeof project.period === "string") return project.period;
  if (project.period?.start) {
    return project.period.end
      ? `${project.period.start} — ${project.period.end}`
      : `${project.period.start} — Present`;
  }
  return project.badge || "";
}

export function ProjectDetailModal({
  project,
  isOpen,
  onClose,
  onOpenContact,
}: ProjectDetailModalProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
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

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!mounted || !isOpen || !project) return null;

  const hasLiveLink = project.link && project.link !== "#";
  const displayImage = project.image || project.logo;

  const modalContent = (
    <div
      className="fixed inset-0 z-[999] flex animate-fade-in items-center justify-center bg-zinc-950/70 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner image with title overlay */}
        {displayImage ? (
          <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-56">
            <Image
              src={displayImage}
              alt={project.title}
              fill
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent dark:from-zinc-950 dark:via-zinc-950/40 dark:to-transparent" />
          </div>
        ) : (
          <div
            className="h-16 w-full shrink-0"
            style={{ backgroundColor: "#FF5500" }}
          />
        )}

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 pt-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              {project.category && (
                <span className="font-medium">{project.category}</span>
              )}
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span>{periodText(project)}</span>
              {project.badge && (
                <>
                  <span className="text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="font-semibold text-[#FF5500]">
                    {project.badge}
                  </span>
                </>
              )}
            </div>
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 cursor-pointer text-2xl leading-none font-light text-zinc-400 transition-colors hover:text-zinc-950 dark:hover:text-white"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Scrollable body */}
        <div className="custom-scrollbar space-y-6 overflow-y-auto px-6 py-5">
          {/* Description */}
          <p className="text-sm leading-relaxed whitespace-pre-line text-zinc-700 dark:text-zinc-300">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-5 dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-2.5">
              {hasLiveLink && (
                <Link
                  href={project.link!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer rounded-md px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-85"
                  style={{ backgroundColor: "#FF5500" }}
                >
                  {project.link!.includes("figma.com")
                    ? "Open Figma Prototype"
                    : "Visit Live Site"}
                </Link>
              )}

              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer rounded-md border border-zinc-300 px-5 py-2.5 text-sm font-bold text-zinc-800 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-white dark:hover:text-white"
                >
                  Repository
                </Link>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                if (onOpenContact) onOpenContact();
              }}
              className="cursor-pointer text-sm font-bold transition-opacity hover:opacity-75"
              style={{ color: "#FF5500" }}
            >
              Discuss a Similar Project →
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
