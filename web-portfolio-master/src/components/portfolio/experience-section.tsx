"use client";

import { ExternalLink } from "lucide-react";
import Image from "next/image";
import React from "react";

import { MagicRings } from "@/components/ui/magic-rings";
import { formatPeriodWithDuration } from "@/lib/date-utils";
import { cn } from "@/lib/utils";

interface PositionItem {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
}

interface CompanyExperience {
  id: string;
  company: string;
  companyUrl?: string;
  country?: string;
  flagIcon?: string;
  positions: PositionItem[];
}

export function ExperienceSection() {
  const experiences: CompanyExperience[] = [
    {
      id: "ukm-broadcasting-unesa",
      company: "UKM Broadcasting Kampus 5 UNESA",
      country: "Student Organization",
      positions: [
        {
          id: "ukm-creative-lead",
          title: "Head of Creative Division",
          startDate: "05.2025",
          endDate: "01.2026",
        },
      ],
    },
    {
      id: "unesa",
      company: "Universitas Negeri Surabaya",
      companyUrl: "https://www.unesa.ac.id/",
      country: "Surabaya, Indonesia",
      positions: [
        {
          id: "unesa-informatics",
          title: "B.Sc. in Informatics Engineering · Faculty of Engineering",
          startDate: "08.2024",
        },
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative z-10 w-full scroll-mt-20 overflow-hidden bg-zinc-50 px-6 py-20 text-zinc-900 transition-colors duration-300 sm:px-10 sm:py-28 lg:px-12 dark:bg-[#1b1612] dark:text-white"
    >
      {/* Wide MagicRings background */}
      <div className="pointer-events-none absolute inset-x-0 top-24 bottom-12 z-0 w-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_25%,black_75%,transparent_100%)] opacity-35 dark:opacity-60">
        <MagicRings
          color="#FF5500"
          colorTwo="#6366F1"
          ringCount={8}
          speed={1}
          attenuation={7}
          lineThickness={2}
          baseRadius={0.45}
          radiusStep={0.16}
          scaleRate={0.14}
          opacity={0.85}
          blur={0}
          noiseAmount={0.08}
          rotation={0}
          ringGap={1.5}
          fadeIn={0.7}
          fadeOut={0.5}
          followMouse={true}
          mouseInfluence={0.25}
          hoverScale={1.15}
          parallax={0.08}
          clickBurst={false}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl space-y-12 sm:space-y-16">
        {/* Section Title Header */}
        <div className="flex items-center gap-3">
          <span className="size-2.5 rounded-full bg-[#FF5500] shadow-[0_0_10px_#FF5500]" />
          <h2 className="font-mono text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl md:text-4xl dark:text-white">
            Experience &amp; Education
          </h2>
        </div>

        {/* Timeline Container: Instant rendering without reveal animation */}
        <div className="relative ml-3.5 space-y-12 border-l-2 border-zinc-200 pl-6 sm:ml-5 sm:pl-10 dark:border-white/10">
          {experiences.map((companyExp) => (
            <div key={companyExp.id} className="group/company relative">
              {/* Glowing Timeline Node Dot */}
              <span className="absolute top-1.5 -left-[31px] size-3.5 rounded-full border-2 border-orange-500 bg-white shadow-[0_0_8px_#FF5500] transition-transform group-hover/company:scale-125 sm:-left-[47px] dark:bg-zinc-950" />

              {/* Company Name & Country Tag */}
              <div className="mb-4 flex flex-wrap items-center gap-3">
                {companyExp.companyUrl ? (
                  <a
                    href={companyExp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-bold tracking-wider text-zinc-950 uppercase transition-colors hover:text-[#FF5500] sm:text-base dark:text-white dark:hover:text-[#FF5500]"
                  >
                    <span>{companyExp.company}</span>
                    <ExternalLink className="size-4 opacity-70 transition-transform group-hover/company:translate-x-0.5 group-hover/company:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="font-mono text-sm font-bold tracking-wider text-zinc-950 uppercase sm:text-base dark:text-white">
                    {companyExp.company}
                  </span>
                )}

                {companyExp.country && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span>•</span>
                    {companyExp.flagIcon && (
                      <Image
                        src={companyExp.flagIcon}
                        alt={companyExp.country}
                        width={18}
                        height={18}
                        className="size-4 rounded-full object-cover shadow-sm"
                        unoptimized
                      />
                    )}
                    <span>{companyExp.country}</span>
                  </span>
                )}
              </div>

              {/* Positions under company */}
              <div className="space-y-4">
                {companyExp.positions.map((pos) => {
                  const periodInfo = formatPeriodWithDuration(
                    pos.startDate,
                    pos.endDate
                  );
                  const isOngoing = !pos.endDate;

                  return (
                    <div
                      key={pos.id}
                      className={cn(
                        "flex flex-col justify-between gap-2 rounded-xl border bg-white/70 p-4.5 shadow-sm transition-all sm:flex-row sm:items-center sm:p-5 dark:bg-zinc-950/70",
                        isOngoing
                          ? "animate-border-blink border-amber-500 hover:border-amber-500"
                          : "border-zinc-200/80 hover:border-orange-500/40 hover:shadow-orange-500/10 dark:border-white/10 dark:hover:border-orange-500/40",
                        companyExp.positions.length > 1 &&
                          "border-l-4 border-l-orange-500"
                      )}
                    >
                      <h3 className="text-lg font-bold tracking-tight text-zinc-950 sm:text-xl dark:text-white">
                        {pos.title}
                      </h3>

                      <div className="flex items-center gap-2 self-start font-mono text-xs font-medium text-zinc-600 sm:self-center sm:text-sm dark:text-zinc-400">
                        <span>{periodInfo.displayPeriod}</span>
                        {periodInfo.durationText && (
                          <>
                            <span className="text-zinc-300 dark:text-zinc-700">
                              •
                            </span>
                            <span className="font-semibold text-[#FF5500]">
                              ({periodInfo.durationText})
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
