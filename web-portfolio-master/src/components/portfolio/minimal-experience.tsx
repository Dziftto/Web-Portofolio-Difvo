"use client";

import { ArrowUpRight, ChevronDown, Minimize2 } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

interface ExperienceItem {
  companyName: string;
  role: string;
  period: string;
  flag?: string;
  bullets: string[];
  url?: string;
  urlLabel?: string;
}

function FormattedPeriod({ period }: { period: string }) {
  const parts = period.split(/(\d{1,2}\/\d{4})/g);

  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^(\d{1,2}\/)(\d{4})$/);
        if (match) {
          const [, month, year] = match;
          return (
            <span key={index} className="inline-flex items-baseline">
              <sup className="font-mono text-[8px] opacity-75 sm:text-[9px]">
                {month}
              </sup>
              <span>{year}</span>
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

const EXPERIENCES: ExperienceItem[] = [
  {
    companyName: "UKM Broadcasting Kampus 5 UNESA",
    role: "Head of Creative Division",
    period: "5/2025 - 1/2026",
    bullets: [
      "Managed content planning, production, and publication for student activity unit (UKM) needs and campus events through official UKM channels.",
      "Led and coordinated creative division members, and collaboratively delivered creative content workshops with fellow members to strengthen the team's content production capabilities.",
    ],
  },
];

const EDUCATION_ITEMS: ExperienceItem[] = [
  {
    companyName: "Universitas Negeri Surabaya",
    role: "B.Sc. in Informatics Engineering · Faculty of Engineering",
    period: "8/2024 - present",
    bullets: [
      "Undergraduate student in Informatics Engineering in Surabaya, Indonesia, focusing on UI/UX Design and Front-End Web Development.",
    ],
    url: "https://www.unesa.ac.id/",
    urlLabel: "unesa.ac.id",
  },
];

interface MinimalExperienceProps {
  hideHeader?: boolean;
  onSwitchToCompact?: () => void;
}

function ExperienceTimelineGroup({
  items,
  defaultOpenKey,
}: {
  items: ExperienceItem[];
  defaultOpenKey?: string | null;
}) {
  const [openKey, setOpenKey] = useState<string | null>(
    defaultOpenKey ?? null
  );

  const toggleKey = (key: string) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="relative ml-2 sm:ml-3">
      {/* Continuous vertical timeline track line */}
      <div
        className="absolute top-2.5 bottom-2.5 left-0 w-px bg-neutral-300 dark:bg-zinc-700"
        aria-hidden="true"
      />

      {/* Connected white card for experience text content */}
      <div className="dark:bg-zinc-850 ml-6 rounded-xl border border-neutral-200/70 bg-white p-1 shadow-2xs dark:border-transparent dark:bg-[#2a211a]">
        {items.map((exp, index) => {
          const itemKey = `${exp.companyName}-${index}`;
          const isOpen = openKey === itemKey;
          const lowerPeriod = exp.period.toLowerCase();
          const isCurrent = lowerPeriod.includes("present");

          return (
            <div
              key={itemKey}
              onClick={() => toggleKey(itemKey)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleKey(itemKey);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              className="group/item relative cursor-pointer rounded-lg px-2.5 py-0.5 transition-colors duration-200 hover:bg-neutral-100/70 focus:outline-hidden sm:px-3 sm:py-1 dark:hover:bg-white/[0.06]"
            >
              {/* Timeline Indicator outside the card */}
              <div className="pointer-events-none absolute top-2.5 -left-[29px] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:top-3">
                {isCurrent ? (
                  <span className="h-2 w-2 rounded-full bg-neutral-900 ring-4 ring-[#f3ead8] transition-transform duration-200 group-hover/item:scale-125 dark:bg-white dark:ring-[#1b1612]" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-400 ring-2 ring-[#f3ead8] transition-colors duration-200 group-hover/item:bg-neutral-600 dark:bg-zinc-500 dark:ring-[#1b1612] dark:group-hover/item:bg-zinc-300" />
                )}
              </div>

              {/* Row Content */}
              <div>
                <div className="flex items-start justify-between gap-3 sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-medium text-neutral-900 transition-colors group-hover/item:text-black sm:text-[13px] dark:text-[#efe3cf] dark:group-hover/item:text-white">
                      {exp.role}
                    </h3>

                    <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-light tracking-[-0.01em] text-neutral-500 sm:text-xs dark:text-neutral-400">
                      <span>{exp.companyName}</span>
                      {exp.flag && (
                        <Image
                          src={exp.flag}
                          alt="Flag"
                          width={16}
                          height={16}
                          className="inline-block h-3.5 w-3.5 shrink-0 object-contain align-middle"
                        />
                      )}
                    </div>
                  </div>

                  {/* Date range & Chevron */}
                  <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                    <span className="text-[11px] font-light text-neutral-400 sm:text-xs dark:text-neutral-500">
                      <FormattedPeriod period={exp.period} />
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 text-neutral-400 transition-transform duration-300 group-hover/item:text-neutral-700 dark:text-neutral-500 dark:group-hover/item:text-neutral-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Collapsible details: Bullets + Website link */}
                {isOpen && (
                  <div
                    className="pt-3 pb-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ul className="space-y-1.5 text-xs leading-relaxed font-light tracking-[-0.01em] text-neutral-600 sm:text-[12.5px] dark:text-[#efe3cf]">
                      {exp.bullets.map((bullet, bIndex) => (
                        <li key={bIndex} className="flex items-start gap-2">
                          <span
                            className="text-neutral-400 select-none dark:text-[#a39482]"
                            aria-hidden="true"
                          >
                            •
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.url && (
                      <div className="mt-3">
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[11px] font-light text-neutral-500 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"
                        >
                          <span className="underline decoration-dotted underline-offset-4 hover:decoration-solid">
                            {exp.urlLabel || exp.url}
                          </span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MinimalExperience({
  hideHeader = false,
  onSwitchToCompact,
}: MinimalExperienceProps = {}) {
  return (
    <section id="experience" className="scroll-mt-12 space-y-5 sm:scroll-mt-16">
      <div>
        {!hideHeader && (
          <div className="mb-2 flex h-5 items-center justify-between sm:mb-2.5">
            <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
              experience
            </h2>
            {onSwitchToCompact && (
              <button
                type="button"
                onClick={onSwitchToCompact}
                title="Compact view"
                aria-label="Compact view"
                className="group hidden h-7 items-center gap-1 rounded-lg border border-neutral-300/80 bg-white px-2 text-xs font-medium text-neutral-800 shadow-2xs transition-all duration-200 hover:border-black hover:bg-neutral-50 hover:text-black active:scale-95 sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:border-white dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <Minimize2 className="h-3 w-3" />
                <span className="text-[11px]">compact</span>
              </button>
            )}
          </div>
        )}

        <ExperienceTimelineGroup
          items={EXPERIENCES}
          defaultOpenKey="UKM Broadcasting Kampus 5 UNESA-0"
        />
      </div>

      <div>
        {!hideHeader && (
          <div className="mb-2 flex h-5 items-center justify-between sm:mb-2.5">
            <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
              education
            </h2>
          </div>
        )}

        <ExperienceTimelineGroup
          items={EDUCATION_ITEMS}
          defaultOpenKey="Universitas Negeri Surabaya-0"
        />
      </div>
    </section>
  );
}
