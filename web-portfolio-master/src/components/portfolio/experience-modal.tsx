"use client";

import { Briefcase, ExternalLink, MapPin, User, X } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { EXPERIENCES } from "@/features/profile/data/experiences";
import { USER } from "@/features/profile/data/user";
import { formatPeriodWithDuration } from "@/lib/date-utils";

interface ExperienceModalProps {
  isOpen: boolean;
  type: "experience" | "about";
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function ExperienceModal({
  isOpen,
  type,
  onClose,
}: ExperienceModalProps) {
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

  if (!mounted || !isOpen) return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-[999] flex animate-fade-in items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6 dark:bg-black/90"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white p-5 shadow-2xl transition-colors sm:p-6 dark:border-white/15 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-orange-500/15 blur-3xl" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-10 flex size-8 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-950 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {type === "about" ? (
          <div className="space-y-4 overflow-y-auto pr-1">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-orange-500/10 px-2.5 py-0.5 text-xs font-semibold text-orange-600 dark:text-orange-400">
              <User className="h-3.5 w-3.5" />
              <span>About Difvo</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
              {USER.displayName}
            </h2>
            <p className="text-xs leading-relaxed whitespace-pre-line text-zinc-600 sm:text-sm dark:text-zinc-300">
              {USER.about}
            </p>
            <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 text-xs text-zinc-600 dark:border-white/10 dark:bg-zinc-950/80 dark:text-zinc-400">
              <div className="flex items-center gap-2 text-zinc-800 dark:text-zinc-300">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span>{USER.address}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-800 dark:text-zinc-300">
                <Briefcase className="h-4 w-4 text-orange-500" />
                <span>{USER.jobTitle}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 overflow-y-auto pr-1">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-orange-500/10 px-2.5 py-0.5 text-xs font-semibold text-orange-600 dark:text-orange-400">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Work Experience</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
              Career Journey
            </h2>

            <div className="space-y-3.5 pt-1">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="space-y-2.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-white/10 dark:bg-zinc-950/80"
                >
                  <div className="flex items-center gap-3">
                    {exp.companyLogo && (
                      <div className="relative size-9 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 dark:border-white/10 dark:bg-zinc-900">
                        <Image
                          src={exp.companyLogo}
                          alt={exp.companyName}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-zinc-900 transition-colors hover:text-orange-600 sm:text-sm dark:text-white dark:hover:text-orange-400"
                          >
                            <span>{exp.companyName}</span>
                            <ExternalLink className="h-3 w-3 opacity-70" />
                          </a>
                        ) : (
                          <h3 className="text-xs font-bold text-zinc-900 sm:text-sm dark:text-white">
                            {exp.companyName}
                          </h3>
                        )}
                        {exp.flagIcon && (
                          <Image
                            src={exp.flagIcon}
                            alt={exp.companyName}
                            width={22}
                            height={22}
                            className="size-5 shrink-0 rounded-full object-cover shadow-sm"
                            unoptimized
                          />
                        )}
                      </div>
                      {exp.positions[0] &&
                        (() => {
                          const info = formatPeriodWithDuration(
                            exp.positions[0].employmentPeriod.start,
                            exp.positions[0].employmentPeriod.end
                          );
                          return (
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                              <span>{exp.positions[0].title}</span>
                              <span>•</span>
                              <span>{info.displayPeriod}</span>
                              {info.durationText && (
                                <span className="rounded bg-orange-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
                                  {info.durationText}
                                </span>
                              )}
                            </div>
                          );
                        })()}
                    </div>
                  </div>

                  <div className="space-y-1 border-l-2 border-orange-500/40 pl-1 text-[11px] text-zinc-600 dark:text-zinc-300">
                    <p className="whitespace-pre-line text-zinc-500 dark:text-zinc-400">
                      {exp.positions[0]?.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
