"use client";

import { ArrowLeft } from "lucide-react";
import React from "react";

import { useTab } from "@/components/portfolio/tab-provider";

export function MinimalWriting() {
  const { goBack } = useTab();

  return (
    <section id="writing" className="pt-2">
      <div className="-mt-2 mb-4">
        <button
          type="button"
          onClick={goBack}
          className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-light text-neutral-400 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>back to home</span>
        </button>
      </div>

      <div className="mb-4 flex items-baseline justify-between gap-4 sm:mb-6">
        <h2 className="font-serif text-sm font-medium text-neutral-500 dark:text-neutral-400">
          writing
        </h2>
      </div>

      <div className="rounded-xl border border-neutral-200/70 bg-white p-6 text-center text-xs text-neutral-500 shadow-2xs dark:border-transparent dark:bg-[#2a211a] dark:text-neutral-400">
        No articles published yet.
      </div>
    </section>
  );
}
