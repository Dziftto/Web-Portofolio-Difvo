import { LinkIcon, Maximize2Icon } from "lucide-react";
import Image from "next/image";
import React from "react";

import { Icons } from "@/components/icons";
import { Markdown } from "@/components/markdown";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { Prose } from "@/components/ui/typography";
import { UTM_PARAMS } from "@/config/site";
import { cn } from "@/lib/utils";
import { addQueryParams } from "@/utils/url";

import type { Project } from "../../types/projects";

export function ProjectItem({
  className,
  project,
}: {
  className?: string;
  project: Project;
}) {
  const { start, end } = project.period;
  const isOngoing = !end;

  return (
    <Dialog>
      <div
        className={cn(
          "group/card relative overflow-hidden rounded-none border border-zinc-200 bg-card/50 p-6 transition-all duration-300 hover:border-[#FF5500] hover:bg-card dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-[#FF5500] dark:hover:bg-zinc-900/50",
          className
        )}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {project.logo ? (
            <div className="relative size-20 shrink-0 overflow-hidden rounded-none border border-zinc-300 bg-background p-2.5 shadow-sm transition-transform duration-500 group-hover/card:scale-105 dark:border-zinc-700">
              <Image
                src={project.logo}
                alt={project.title}
                fill
                className="object-contain p-2 select-none"
                unoptimized
                aria-hidden="true"
              />
            </div>
          ) : (
            <div
              className="flex size-20 shrink-0 items-center justify-center rounded-none border border-dashed border-muted-foreground/30 bg-muted/30 text-muted-foreground"
              aria-hidden="true"
            >
              <Icons.project className="size-8 opacity-40" />
            </div>
          )}

          <div className="flex-1 space-y-2.5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover/card:text-[#FF5500]">
                  {project.title}
                </h3>
                <dl className="mt-1">
                  <dt className="sr-only">Period</dt>
                  <dd className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground/80">
                    <span className="font-mono">{start}</span>
                    <span className="font-mono opacity-40">—</span>
                    {isOngoing ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[#FF5500]">
                        Present
                      </span>
                    ) : (
                      <span className="font-mono">{end}</span>
                    )}
                  </dd>
                </dl>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <DialogTrigger asChild>
                  <button className="flex size-9 cursor-pointer items-center justify-center rounded-none border border-zinc-300 bg-muted/50 text-muted-foreground shadow-sm transition-all hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950">
                    <Maximize2Icon className="size-4" />
                  </button>
                </DialogTrigger>

                <SimpleTooltip content="Visit Project">
                  <a
                    className="relative flex size-9 items-center justify-center rounded-none border border-zinc-300 bg-muted/50 text-muted-foreground shadow-sm transition-all hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white dark:border-zinc-700"
                    href={addQueryParams(project.link, UTM_PARAMS)}
                    target="_blank"
                    rel="noopener"
                  >
                    <LinkIcon className="size-4" />
                    <span className="sr-only">Visit Project</span>
                  </a>
                </SimpleTooltip>
              </div>
            </div>

            {project.description && (
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground/90">
                {project.description}
              </p>
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.skills.slice(0, 4).map((skill, index) => (
                <span
                  key={index}
                  className="rounded-none border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-800 uppercase dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {skill}
                </span>
              ))}
              {project.skills.length > 4 && (
                <span className="flex items-center px-1 font-mono text-[11px] font-medium text-muted-foreground">
                  +{project.skills.length - 4} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <DialogContent className="max-w-3xl rounded-none border border-zinc-300 sm:max-h-[85vh] sm:overflow-y-auto dark:border-zinc-700">
        <DialogHeader className="mb-6">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
            {project.logo && (
              <div className="relative size-24 shrink-0 overflow-hidden rounded-none border border-zinc-300 bg-card p-2 shadow-sm sm:size-32 dark:border-zinc-700">
                <Image
                  src={project.logo}
                  alt={project.title}
                  fill
                  className="object-contain p-2"
                  unoptimized
                />
              </div>
            )}
            <div className="flex-1 space-y-2">
              <DialogTitle className="text-2xl font-bold sm:text-3xl">
                {project.title}
              </DialogTitle>
              <p className="font-mono text-sm tracking-tight text-muted-foreground uppercase">
                {start} {isOngoing ? "— Present" : `— ${end}`}
              </p>
              {project.link && project.link !== "#" && (
                <a
                  href={addQueryParams(project.link, UTM_PARAMS)}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 rounded-none border border-zinc-300 bg-muted/50 px-3 py-1 font-mono text-xs font-medium hover:border-zinc-950 dark:border-zinc-700"
                >
                  <LinkIcon className="size-3" />
                  {new URL(project.link).hostname}
                </a>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-8 pb-4">
          {project.description && (
            <div className="space-y-4">
              <h4 className="border-b border-zinc-200 pb-2 font-mono text-base font-semibold uppercase dark:border-zinc-800">
                Architecture & Overview
              </h4>
              <Prose className="max-w-none">
                <Markdown>{project.description}</Markdown>
              </Prose>
            </div>
          )}

          {project.skills.length > 0 && (
            <div className="space-y-4">
              <h4 className="border-b border-zinc-200 pb-2 font-mono text-base font-semibold uppercase dark:border-zinc-800">
                Technologies & Stack
              </h4>
              <ul className="flex flex-wrap gap-2 font-mono">
                {project.skills.map((skill, index) => (
                  <li key={index} className="flex">
                    <span className="rounded-none border border-zinc-300 bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-none border border-zinc-300 bg-muted/30 p-6 dark:border-zinc-800">
            <h4 className="mb-2 font-mono text-xs font-bold tracking-widest text-[#FF5500] uppercase">
              {"//"} PRODUCTION INSIGHT
            </h4>
            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              Architected for high throughput, robust security schemas, and
              clean modular component boundaries.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
