"use client";

import dayjs from "dayjs";
import { ArrowUpRight, Award, BadgeCheck, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import React, { useMemo, useState } from "react";

import { AWARDS } from "@/features/profile/data/awards";
import { CERTIFICATIONS } from "@/features/profile/data/certifications";
import type { Award as AwardType } from "@/features/profile/types/awards";
import type { Certification } from "@/features/profile/types/certifications";

type AchievementFilter = "all" | "certificates" | "achievements";

interface UnifiedCredential {
  id: string;
  kind: "certificate" | "achievement";
  title: string;
  subtitle: string;
  dateLabel: string;
  sortDate: number;
  badge?: string;
  credentialId?: string;
  description?: string;
  links?: { label: string; url: string }[];
}

function normalizeCertification(
  cert: Certification,
  index: number
): UnifiedCredential {
  const parsed = dayjs(cert.issueDate);
  return {
    id: `cert-${cert.credentialID || index}-${cert.title}`,
    kind: "certificate",
    title: cert.title,
    subtitle: cert.issuer,
    dateLabel: parsed.isValid() ? parsed.format("MMM YYYY") : cert.issueDate,
    sortDate: parsed.isValid() ? parsed.valueOf() : 0,
    credentialId: cert.credentialID || undefined,
    links:
      cert.credentialURL && cert.credentialURL !== "#"
        ? [{ label: "Verify credential", url: cert.credentialURL }]
        : undefined,
  };
}

function normalizeAward(award: AwardType): UnifiedCredential {
  const parsed = dayjs(award.date);
  const dateLabel = parsed.isValid()
    ? award.date.length === 4
      ? award.date
      : parsed.format("MMM YYYY")
    : award.date;

  return {
    id: `award-${award.id}`,
    kind: "achievement",
    title: award.title,
    subtitle: [award.prize, award.grade].filter(Boolean).join(" · "),
    dateLabel,
    sortDate: parsed.isValid() ? parsed.valueOf() : 0,
    badge: award.prize,
    description: award.description,
    links:
      award.links && award.links.length > 0
        ? award.links
        : award.referenceLink && award.referenceLink !== "#"
          ? [{ label: "View reference", url: award.referenceLink }]
          : undefined,
  };
}

interface MinimalAchievementsProps {
  hideHeader?: boolean;
}

export function MinimalAchievements({
  hideHeader = false,
}: MinimalAchievementsProps = {}) {
  const [filter, setFilter] = useState<AchievementFilter>("all");
  const [openKey, setOpenKey] = useState<string | null>(null);

  const items = useMemo(() => {
    const certs = CERTIFICATIONS.map(normalizeCertification);
    const awards = AWARDS.map(normalizeAward);
    const combined = [...certs, ...awards].sort(
      (a, b) => b.sortDate - a.sortDate
    );

    if (filter === "certificates") {
      return combined.filter((item) => item.kind === "certificate");
    }
    if (filter === "achievements") {
      return combined.filter((item) => item.kind === "achievement");
    }
    return combined;
  }, [filter]);

  const filterTabs: { id: AchievementFilter; label: string; count: number }[] =
    [
      {
        id: "all",
        label: "All",
        count: CERTIFICATIONS.length + AWARDS.length,
      },
      {
        id: "certificates",
        label: "Certificates",
        count: CERTIFICATIONS.length,
      },
      {
        id: "achievements",
        label: "Achievements",
        count: AWARDS.length,
      },
    ];

  return (
    <section id="achievements">
      {!hideHeader && (
        <div className="mb-2 flex h-5 items-center justify-between sm:mb-2.5">
          <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
            certificates &amp; achievements
          </h2>
        </div>
      )}

      {/* Filter pills */}
      <div className="mb-2.5 flex flex-wrap items-center gap-1 sm:mb-3">
        {filterTabs.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setOpenKey(null);
              }}
              className={`shrink-0 cursor-pointer touch-manipulation rounded-md px-1.5 py-0.5 text-[10.5px] font-medium transition-colors duration-150 sm:px-2 sm:py-0.5 sm:text-[11px] ${
                isActive
                  ? "bg-[#b4532a] font-semibold text-white shadow-xs dark:bg-[#c0602f]"
                  : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200"
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1 font-mono text-[9.5px] opacity-75">
                  ({tab.count})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-neutral-200/70 bg-white px-4 py-5 text-center text-xs font-light text-neutral-500 shadow-2xs dark:border-transparent dark:bg-[#2a211a] dark:text-[#a39482]">
          {filter === "certificates"
            ? "No certificates added yet."
            : filter === "achievements"
              ? "No achievements added yet."
              : "No certificates or achievements added yet."}
        </div>
      ) : (
        <div className="flex flex-col rounded-xl border border-neutral-200/70 bg-white p-1 shadow-2xs dark:border-transparent dark:bg-[#2a211a]">
          {items.map((item) => {
            const isOpen = openKey === item.id;
            const hasDetails = Boolean(
              item.description ||
                item.credentialId ||
                (item.links && item.links.length > 0)
            );

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (hasDetails) {
                    setOpenKey((prev) => (prev === item.id ? null : item.id));
                  }
                }}
                onKeyDown={(e) => {
                  if (hasDetails && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setOpenKey((prev) => (prev === item.id ? null : item.id));
                  }
                }}
                role={hasDetails ? "button" : undefined}
                tabIndex={hasDetails ? 0 : undefined}
                aria-expanded={hasDetails ? isOpen : undefined}
                className={`group/item touch-manipulation rounded-lg px-2.5 py-1.5 transition-colors duration-150 focus:outline-hidden sm:px-3 sm:py-2 sm:hover:bg-neutral-100/70 sm:dark:hover:bg-white/[0.06] ${
                  hasDetails ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-2">
                    <span
                      className="mt-0.5 shrink-0 text-[#8c4e28] dark:text-[#efe3cf]/80"
                      aria-hidden="true"
                    >
                      {item.kind === "certificate" ? (
                        <BadgeCheck className="h-3.5 w-3.5" />
                      ) : (
                        <Award className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-medium text-neutral-900 transition-colors group-hover/item:text-black sm:text-[13px] dark:text-[#efe3cf] dark:group-hover/item:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-light tracking-[-0.01em] text-neutral-500 sm:text-xs dark:text-[#a39482]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                    <span className="text-[11px] font-light text-neutral-400 sm:text-xs dark:text-neutral-500">
                      {item.dateLabel}
                    </span>
                    {hasDetails && (
                      <ChevronDown
                        className={`h-3 w-3 text-neutral-400 transition-transform duration-200 dark:text-neutral-500 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </div>
                </div>

                {hasDetails && (
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="mt-2 pl-5.5"
                      >
                        {item.description && (
                          <p className="text-[11px] leading-relaxed font-light text-neutral-600 sm:text-xs dark:text-[#efe3cf]/90">
                            {item.description}
                          </p>
                        )}
                        {item.credentialId && (
                          <p className="mt-1 font-mono text-[10px] text-neutral-500 dark:text-[#a39482]">
                            Credential ID: {item.credentialId}
                          </p>
                        )}
                        {item.links && item.links.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap items-center gap-3">
                            {item.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8c4e28] underline decoration-dashed underline-offset-3 hover:decoration-solid dark:text-[#efe3cf]"
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
