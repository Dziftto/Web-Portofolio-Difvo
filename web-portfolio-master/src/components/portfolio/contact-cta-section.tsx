"use client";

import { ArrowUpRight } from "lucide-react";
import React from "react";

interface ContactCtaSectionProps {
  onOpenContact?: () => void;
}

export function ContactCtaSection({ onOpenContact }: ContactCtaSectionProps) {
  return (
    <section
      id="contact"
      className="relative z-10 w-full scroll-mt-24 bg-zinc-50 px-6 py-20 text-zinc-900 transition-colors duration-300 sm:px-10 sm:py-28 lg:px-12 dark:bg-[#1b1612] dark:text-white"
    >
      <div className="mx-auto max-w-3xl space-y-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 text-xs font-medium tracking-wide text-zinc-600 sm:text-sm dark:text-zinc-400">
          <span className="size-2 rounded-full bg-[#FF5500] shadow-[0_0_8px_#FF5500]" />
          <span>Let&apos;s Connect</span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-zinc-950 sm:text-5xl md:text-6xl dark:text-white">
          Start a Project With Me
        </h2>

        {/* Orange CTA Button */}
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => {
              if (onOpenContact) {
                onOpenContact();
              } else {
                window.location.href =
                  "mailto:difvoerza@gmail.com?subject=Internship%20%2F%20Project%20Inquiry";
              }
            }}
            className="group flex transform cursor-pointer items-center gap-3.5 rounded-none border border-[#FF5500] bg-[#FF5500] py-3 pr-3 pl-7 font-mono text-sm font-bold text-white shadow-xl shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff641a] sm:text-base"
          >
            <span>Get in Touch</span>
            <span className="flex size-9 items-center justify-center rounded-none bg-white text-[#FF5500] shadow-md">
              <ArrowUpRight className="h-4 w-4 transform transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
