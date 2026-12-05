import dayjs from "dayjs";
import { ArrowUpRightIcon, PinIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { Tag } from "@/components/ui/tag";
import type { ProjectDetail } from "@/features/project-details/types/ProjectDetail";
import { cn } from "@/lib/utils";

export function ProjectDetailItem({
  project,
  shouldPreloadImage,
}: {
  project: ProjectDetail;
  shouldPreloadImage?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group/card flex flex-col gap-5 rounded-[2rem] border bg-card/50 p-6 transition-all duration-500 hover:bg-card hover:shadow-2xl dark:bg-zinc-900/40 dark:hover:bg-zinc-900/60",
        "max-sm:mx-2",
        "relative overflow-hidden"
      )}
    >
      {project.metadata.image && (
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border bg-muted/20 shadow-inner transition-shadow group-hover/card:shadow-md">
          <Image
            src={project.metadata.image}
            alt={project.metadata.title}
            fill
            quality={100}
            priority={shouldPreloadImage}
            className="object-cover transition-transform duration-700 group-hover/card:scale-105"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />

          {project.metadata.pinned && (
            <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-xl bg-info shadow-lg shadow-info/20">
              <PinIcon className="size-4 rotate-45 text-white" />
              <span className="sr-only">Pinned</span>
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3 px-2">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover/card:text-primary">
              {project.metadata.title}
              {project.metadata.new && (
                <span className="ml-3 inline-flex items-center rounded-full bg-info/10 px-2 py-0.5 text-[10px] font-bold tracking-wider text-info uppercase ring-1 ring-info/20 ring-inset">
                  New
                </span>
              )}
            </h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground/80">
              {project.metadata.description}
            </p>
          </div>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted/50 text-muted-foreground transition-all group-hover/card:bg-primary group-hover/card:text-primary-foreground">
            <ArrowUpRightIcon className="size-5" />
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-edge/50 pt-4">
          <div className="flex flex-wrap gap-2">
            <Tag className="border-none bg-muted/50 text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
              {project.metadata.category || "Project"}
            </Tag>
          </div>
          <time
            dateTime={dayjs(
              project.metadata.updatedAt || project.metadata.createdAt
            ).toISOString()}
            className="font-mono text-[11px] font-medium tracking-tighter text-muted-foreground/60 uppercase"
          >
            {dayjs(
              project.metadata.updatedAt || project.metadata.createdAt
            ).format("MMM YYYY")}
          </time>
        </div>
      </div>
    </Link>
  );
}
