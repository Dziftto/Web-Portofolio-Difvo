"use client";

import dayjs from "dayjs";
import { ExternalLink, Loader2 } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

import type { Activity } from "@/components/kibo-ui/contribution-graph";
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from "@/components/kibo-ui/contribution-graph";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface DetailedActivity extends Activity {
  github?: number;
}

interface ApiResponse {
  years: string[];
  currentYear: string;
  totalPerYear: Record<string, number>;
  activities: DetailedActivity[];
}

export function UnifiedActivityCalendar() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState<string>("2026");

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const res = await fetch("/api/contributions");
        if (res.ok) {
          const json: ApiResponse = await res.json();
          if (isMounted) {
            setData(json);
            if (json.years?.length) {
              setSelectedYear(json.years[0]);
            }
          }
        }
      } catch (err) {
        console.error("Failed to load contributions:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredActivities = useMemo(() => {
    if (!data?.activities) return [];
    return data.activities.filter((a) => a.date.startsWith(selectedYear));
  }, [data, selectedYear]);

  const yearTotal = useMemo(() => {
    return data?.totalPerYear?.[selectedYear] ?? 0;
  }, [data, selectedYear]);

  const yearsList = data?.years || ["2026", "2025", "2024"];

  if (loading) {
    return (
      <div className="w-full">
        <div className="mb-2 flex h-5 items-center justify-between sm:mb-2.5">
          <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
            what I contribute{" "}
            <span className="font-normal text-neutral-400/80 dark:text-neutral-500/80">
              (github)
            </span>
          </h2>
        </div>
        <div className="flex min-h-[140px] w-full items-center justify-center rounded-xl border border-neutral-200/70 bg-white p-6 shadow-2xs dark:border-transparent dark:bg-[#2a211a]">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <Loader2 className="h-4 w-4 animate-spin text-neutral-500" />
            <span>Loading contributions...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider delayDuration={0}>
      <div className="w-full">
        {/* Section Header: Title on the left, Year Filter Pills on top right */}
        <div className="mb-2 flex items-center justify-between gap-2 sm:mb-2.5">
          <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
            what I contribute{" "}
            <span className="font-normal text-neutral-400/80 dark:text-neutral-500/80">
              (github)
            </span>
          </h2>

          {/* GitHub-style Year Filter Pills on top */}
          <div className="flex items-center gap-1">
            {yearsList.map((year) => {
              const isSelected = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={cn(
                    "cursor-pointer rounded-md px-2 py-0.5 text-[11px] font-medium transition-all",
                    isSelected
                      ? "bg-[#b4532a] font-semibold text-white shadow-xs dark:bg-[#c0602f]"
                      : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-white/[0.06] dark:hover:text-neutral-200"
                  )}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Connected Card */}
        <div className="rounded-xl border border-neutral-200/70 bg-white p-2 shadow-2xs sm:p-2.5 dark:border-transparent dark:bg-[#2a211a]">
          <div className="no-scrollbar w-full overflow-x-auto pb-0.5 sm:overflow-x-visible">
            <ContributionGraph
              className="py-0.5"
              data={filteredActivities}
              blockSize={7.2}
              blockMargin={1.8}
              blockRadius={1.2}
              fontSize={8.5}
            >
              <ContributionGraphCalendar
                className="overflow-visible"
                title={`Contributions in ${selectedYear}`}
              >
                {({ activity, dayIndex, weekIndex }) => {
                  const detailed = activity as DetailedActivity;
                  const isPeak = activity.count >= 10;

                  return (
                    <Tooltip key={activity.date}>
                      <TooltipTrigger asChild>
                        <g>
                          <ContributionGraphBlock
                            activity={activity}
                            dayIndex={dayIndex}
                            weekIndex={weekIndex}
                            style={
                              isPeak
                                ? {
                                    animationDelay: `${((weekIndex * 7 + dayIndex) % 7) * 0.35}s`,
                                  }
                                : undefined
                            }
                            className={cn(
                              "cursor-pointer transition-colors hover:stroke-zinc-950/70 hover:stroke-[1.5] dark:hover:stroke-white/80",
                              isPeak && "commit-sparkle"
                            )}
                          />
                        </g>
                      </TooltipTrigger>

                      <TooltipContent
                        className="pointer-events-none z-50 rounded-lg border border-zinc-200/90 bg-white/95 px-2.5 py-1.5 text-xs text-zinc-900 shadow-md backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95 dark:text-zinc-100"
                        sideOffset={6}
                      >
                        <div className="space-y-1">
                          <p className="font-semibold">
                            {detailed.count}{" "}
                            {detailed.count === 1
                              ? "contribution"
                              : "contributions"}
                          </p>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            {dayjs(activity.date).format("dddd, D MMMM YYYY")}
                          </p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  );
                }}
              </ContributionGraphCalendar>

              <ContributionGraphFooter className="mt-2.5 flex items-center justify-between gap-3 text-xs">
                <ContributionGraphTotalCount>
                  {() => (
                    <span className="text-[11px] font-light text-neutral-500 dark:text-neutral-400">
                      <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                        {yearTotal.toLocaleString("en-US")}
                      </strong>{" "}
                      contributions in {selectedYear}
                    </span>
                  )}
                </ContributionGraphTotalCount>

                <ContributionGraphLegend />
              </ContributionGraphFooter>
            </ContributionGraph>
          </div>

          {/* Account Source Badge Footer */}
          <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-2 text-[11px] text-neutral-400 sm:gap-3 dark:border-white/5 dark:text-neutral-500">
            <span>Source:</span>
            <a
              href="https://github.com/difvoerza"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              <span>github/difvoerza</span>
              <ExternalLink className="h-2.5 w-2.5 opacity-60" />
            </a>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
