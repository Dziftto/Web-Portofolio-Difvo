"use client";

import { ChevronsUpDown } from "lucide-react";
import React, { useState } from "react";

import { cn } from "@/lib/utils";

interface StatItemProps {
  label: string;
  value: string;
  detail?: string;
  variant?: "white" | "dark";
}

export function StatsCard({
  label,
  value,
  detail,
  variant = "dark",
}: StatItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  const isWhite = variant === "white";

  return (
    <div
      onClick={() => setIsOpen(!isOpen)}
      className={cn(
        "group relative flex-1 cursor-pointer self-start rounded-none p-4.5 shadow-xl transition-all duration-300 select-none sm:p-5",
        isWhite
          ? "border border-zinc-300 bg-white text-zinc-950 shadow-zinc-200/50 hover:border-zinc-950 dark:border-zinc-700 dark:bg-white dark:text-zinc-950 dark:shadow-2xl dark:hover:border-white"
          : "border border-zinc-800 bg-zinc-950 text-white hover:border-[#FF5500] dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-[#FF5500]"
      )}
    >
      {/* Corner crosshair accents */}
      <span className="pointer-events-none absolute -top-1.5 -left-1.5 font-mono text-[9px] text-zinc-400 select-none dark:text-zinc-600">
        +
      </span>
      <span className="pointer-events-none absolute -top-1.5 -right-1.5 font-mono text-[9px] text-zinc-400 select-none dark:text-zinc-600">
        +
      </span>

      <div
        className={cn(
          "mb-1 flex items-center justify-between gap-1 font-mono text-xs font-medium",
          isWhite ? "text-zinc-700 dark:text-zinc-700" : "text-zinc-400"
        )}
      >
        <span className="flex items-center gap-1.5 truncate">
          <span
            className={
              isWhite ? "font-bold text-zinc-500" : "font-bold text-[#FF5500]"
            }
          >
            •
          </span>
          {label}
        </span>
        <ChevronsUpDown
          className={cn(
            "h-3.5 w-3.5 shrink-0 transition-transform duration-200",
            isWhite ? "text-zinc-900" : "text-zinc-400",
            isOpen && "rotate-180"
          )}
        />
      </div>

      <div
        className={cn(
          "mt-1 font-sans text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl",
          isWhite ? "text-zinc-950" : "text-white"
        )}
      >
        {value}
      </div>

      {detail && (
        <div
          className={cn(
            "overflow-hidden font-sans text-[11px] leading-relaxed transition-all duration-300",
            isWhite
              ? "border-t border-zinc-200 text-zinc-600 dark:border-zinc-200 dark:text-zinc-600"
              : "border-t border-zinc-800 text-zinc-400 dark:border-zinc-800",
            isOpen
              ? "mt-2.5 max-h-48 pt-2.5 opacity-100"
              : "mt-0 max-h-0 pt-0 opacity-0"
          )}
        >
          {detail}
        </div>
      )}
    </div>
  );
}
