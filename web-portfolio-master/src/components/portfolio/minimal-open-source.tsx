"use client";

import { GitCommitHorizontal, Tag } from "lucide-react";
import Image from "next/image";
import React from "react";

import { OPEN_SOURCE_CONTRIBUTIONS } from "@/features/profile/data/open-source-projects";

function GitLabIcon({
  className = "h-4 w-4 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 128 128"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill="#E24329"
        d="m124.755 51.382-.177-.452L107.47 6.282a4.459 4.459 0 0 0-1.761-2.121 4.581 4.581 0 0 0-5.236.281 4.578 4.578 0 0 0-1.518 2.304L87.404 42.088H40.629L29.077 6.746a4.492 4.492 0 0 0-1.518-2.31 4.581 4.581 0 0 0-5.236-.281 4.502 4.502 0 0 0-1.761 2.121L3.422 50.904l-.17.452c-5.059 13.219-.763 28.192 10.537 36.716l.059.046.157.111 26.061 19.516 12.893 9.758 7.854 5.93a5.283 5.283 0 0 0 6.388 0l7.854-5.93 12.893-9.758 26.218-19.634.065-.052c11.273-8.526 15.562-23.472 10.524-36.677z"
      />
      <path
        fill="#FC6D26"
        d="m124.755 51.382-.177-.452a57.79 57.79 0 0 0-23.005 10.341L64 89.682c12.795 9.68 23.934 18.09 23.934 18.09l26.218-19.634.065-.052c11.291-8.527 15.586-23.488 10.538-36.704z"
      />
      <path
        fill="#FCA326"
        d="m40.066 107.771 12.893 9.758 7.854 5.93a5.283 5.283 0 0 0 6.388 0l7.854-5.93 12.893-9.758s-11.152-8.436-23.947-18.09a18379.202 18379.202 0 0 0-23.935 18.09z"
      />
      <path
        fill="#FC6D26"
        d="M26.42 61.271A57.73 57.73 0 0 0 3.422 50.904l-.17.452c-5.059 13.219-.763 28.192 10.537 36.716l.059.046.157.111 26.061 19.516L64 89.655 26.42 61.271z"
      />
    </svg>
  );
}

export function MinimalOpenSource({
  hideHeader = false,
}: {
  hideHeader?: boolean;
} = {}) {
  return (
    <div className="w-full">
      {!hideHeader && (
        <div className="mb-6 flex flex-col gap-2 sm:mb-8">
          <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl dark:text-zinc-100">
            Open Source
          </h2>
          <p className="text-sm leading-relaxed text-gray-500 dark:text-zinc-400">
            Recent contributions and merged patches
          </p>
        </div>
      )}

      <div className="flex flex-col space-y-0.5 sm:space-y-1">
        {OPEN_SOURCE_CONTRIBUTIONS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-x-3 gap-y-1 rounded-md px-2 py-2 transition-colors hover:bg-black/[0.02] sm:-mx-2 sm:flex-row sm:items-center dark:hover:bg-white/[0.03]"
          >
            {/* Col 1: Identity (Icon + Name + Publisher) */}
            <div className="flex w-52 shrink-0 items-center gap-x-2">
              {item.platform === "gitlab" ? (
                <GitLabIcon className="h-4 w-4 shrink-0" />
              ) : (
                <Image
                  src={item.logoUrl || "/images/good-eworkers.jpg"}
                  alt={item.publisherName}
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 rounded-xs object-cover"
                />
              )}
              <div className="flex items-baseline gap-x-1.5 truncate">
                {item.projectUrl ? (
                  <a
                    href={item.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-zinc-900 transition-colors hover:text-black hover:underline sm:text-[13px] dark:text-zinc-100 dark:hover:text-white"
                  >
                    {item.projectName}
                  </a>
                ) : (
                  <span className="text-xs font-medium text-zinc-900 sm:text-[13px] dark:text-zinc-100">
                    {item.projectName}
                  </span>
                )}
                <span className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                  {item.publisherName}
                </span>
              </div>
            </div>

            {/* Col 2: Meta (PR/Commit & Version) */}
            <div className="flex w-44 shrink-0 items-center gap-x-2">
              <a
                href={item.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
              >
                <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0" />
                <span className="underline decoration-dotted underline-offset-4 hover:decoration-solid">
                  {item.prTitle}
                </span>
              </a>
              {/* Version Badge (Hyperlinked when versionUrl is present) */}
              {item.version &&
                (item.versionUrl ? (
                  <a
                    href={item.versionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-x-1 rounded border border-zinc-200/60 bg-zinc-100/80 px-1.5 py-0.5 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700/60 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
                    title={`Release ${item.version}`}
                  >
                    <Tag className="h-2.5 w-2.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                    <span className="font-mono text-[9px] leading-none">
                      {item.version}
                    </span>
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-x-1 rounded border border-zinc-200/60 bg-zinc-100/80 px-1.5 py-0.5 text-zinc-600 dark:border-zinc-700/60 dark:bg-zinc-800/80 dark:text-zinc-300">
                    <Tag className="h-2.5 w-2.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                    <span className="font-mono text-[9px] leading-none">
                      {item.version}
                    </span>
                  </div>
                ))}
            </div>

            {/* Col 3: Description */}
            <span className="min-w-0 flex-1 truncate text-[11px] leading-[1.65] text-zinc-600 sm:text-xs sm:whitespace-normal dark:text-zinc-400">
              {item.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
