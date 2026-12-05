"use client";

import { ArrowRightLeft, Maximize2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import React, { useState } from "react";

import { FlickerText } from "@/components/portfolio/flicker-text";
import { MinimalExperience } from "@/components/portfolio/minimal-experience";
import { MinimalSkills } from "@/components/portfolio/minimal-skills";
import { ProfileProjects } from "@/components/portfolio/profile-projects";

export type SwitcherSection = "experience" | "projects" | "skills";

interface ProfileSectionSwitcherProps {
  onSwitchToFull: () => void;
  activeSection?: SwitcherSection;
  onSectionChange?: (section: SwitcherSection) => void;
}

const SECTION_SEQUENCE: SwitcherSection[] = [
  "experience",
  "projects",
  "skills",
];

const SECTION_TITLES: Record<SwitcherSection, string> = {
  experience: "where I’ve worked",
  projects: "what I'm building",
  skills: "what I build with",
};

export function ProfileSectionSwitcher({
  onSwitchToFull,
  activeSection: externalActiveSection,
  onSectionChange,
}: ProfileSectionSwitcherProps) {
  const [internalActiveSection, setInternalActiveSection] =
    useState<SwitcherSection>("experience");
  const activeSection = externalActiveSection ?? internalActiveSection;

  const [prevSection, setPrevSection] = useState<SwitcherSection>("experience");
  const [rotationDegrees, setRotationDegrees] = useState(0);

  const handleNextSection = () => {
    setRotationDegrees((prev) => prev + 360);

    const currentIndex = SECTION_SEQUENCE.indexOf(activeSection);
    const nextIndex = (currentIndex + 1) % SECTION_SEQUENCE.length;
    const nextSection = SECTION_SEQUENCE[nextIndex];
    setPrevSection(activeSection);
    if (onSectionChange) {
      onSectionChange(nextSection);
    } else {
      setInternalActiveSection(nextSection);
    }
  };

  const nextSectionIndex =
    (SECTION_SEQUENCE.indexOf(activeSection) + 1) % SECTION_SEQUENCE.length;
  const nextSectionTitle = SECTION_TITLES[SECTION_SEQUENCE[nextSectionIndex]];

  // If transitioning between "projects" and "skills", both start with "what "
  const bothStartWithWhat =
    (prevSection === "projects" && activeSection === "skills") ||
    (prevSection === "skills" && activeSection === "projects");

  return (
    <div className="w-full">
      {/* Switcher Header Row */}
      <div className="mb-2.5 flex items-center justify-between gap-3 sm:mb-3">
        {/* Animated Title */}
        <div className="min-w-0 flex-1">
          <h2 className="font-sans text-sm font-medium text-neutral-500 select-none dark:text-neutral-400">
            {bothStartWithWhat ? (
              <span>
                what{" "}
                <FlickerText
                  key={activeSection}
                  text={
                    activeSection === "projects"
                      ? "I'm building"
                      : "I build with"
                  }
                />
              </span>
            ) : (
              <FlickerText
                key={activeSection}
                text={SECTION_TITLES[activeSection]}
              />
            )}
          </h2>
        </div>

        {/* Action Controls: Switch Button and Full Page View Button */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Black & White Switch Icon Button */}
          <div className="group/switch relative inline-flex items-center justify-center">
            <button
              type="button"
              onClick={handleNextSection}
              aria-label={`Switch section (Next: ${nextSectionTitle})`}
              className="group flex h-7 items-center gap-1.5 rounded-lg border border-neutral-300/80 bg-white px-2 text-xs font-medium text-neutral-800 shadow-2xs transition-all duration-200 hover:border-black hover:bg-neutral-50 hover:text-black active:scale-95 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-white dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <motion.span
                animate={{ rotate: rotationDegrees }}
                transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
                className="inline-flex items-center justify-center"
              >
                <ArrowRightLeft className="h-3 w-3" />
              </motion.span>
              <span className="hidden font-mono text-[11px] sm:inline">
                switch
              </span>
            </button>
            <span
              role="tooltip"
              className="pointer-events-none absolute top-full left-1/2 z-20 mt-1.5 -translate-x-1/2 rounded-md border border-neutral-200 bg-white/95 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-neutral-700 opacity-0 shadow-xs transition-all duration-200 group-hover/switch:translate-y-0.5 group-hover/switch:opacity-100 dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-300"
            >
              Next: {nextSectionTitle}
            </span>
          </div>

          {/* Full Page Mode Icon Button */}
          <div className="group/fullpage relative inline-flex items-center justify-center">
            <button
              type="button"
              onClick={onSwitchToFull}
              aria-label="Full page view"
              className="group flex h-7 items-center gap-1 rounded-lg border border-neutral-300/80 bg-white px-2 text-xs font-medium text-neutral-800 shadow-2xs transition-all duration-200 hover:border-black hover:bg-neutral-50 hover:text-black active:scale-95 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-white dark:hover:bg-zinc-800 dark:hover:text-white"
            >
              <Maximize2 className="h-3 w-3" />
              <span className="hidden font-mono text-[11px] sm:inline">
                full
              </span>
            </button>
            <span
              role="tooltip"
              className="pointer-events-none absolute top-full right-0 z-20 mt-1.5 rounded-md border border-neutral-200 bg-white/95 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-neutral-700 opacity-0 shadow-xs transition-all duration-200 group-hover/fullpage:translate-y-0.5 group-hover/fullpage:opacity-100 dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-300"
            >
              Full page view
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Section Content with Snappy Crossfade */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, filter: "blur(12px)" }}
          animate={{
            opacity: 1,
            filter: "blur(0px)",
            transition: {
              opacity: { duration: 0.35, ease: "easeOut" },
              filter: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
            },
          }}
          exit={{
            opacity: 0,
            filter: "blur(0px)",
            transition: { duration: 0.15, ease: "easeOut" },
          }}
        >
          {activeSection === "experience" && <MinimalExperience hideHeader />}
          {activeSection === "projects" && <ProfileProjects hideHeader />}
          {activeSection === "skills" && <MinimalSkills hideHeader />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
