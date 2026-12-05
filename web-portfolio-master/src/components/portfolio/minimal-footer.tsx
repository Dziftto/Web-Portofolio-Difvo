"use client";

import { ArrowUpRight, Check, Github, Linkedin, Mail } from "lucide-react";
import React, { useEffect, useState } from "react";

import { DifvoLogo } from "@/components/difvo-logo";
import { useTab } from "@/components/portfolio/tab-provider";
import { copyText } from "@/utils/copy";

const MAPS_SURABAYA_URL =
  "https://www.google.com/maps/search/?api=1&query=Surabaya,+Indonesia";

interface MinimalFooterProps {
  compact?: boolean;
}

export function MinimalFooter({ compact = false }: MinimalFooterProps) {
  const { setActiveTab } = useTab();
  const currentYear = new Date().getFullYear();
  const [currentTime, setCurrentTime] = useState<string>("");
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    await copyText("difvoerza@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setCurrentTime(formatted);
      } catch {
        setCurrentTime("");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      id="contact"
      className={`scroll-mt-12 border-t border-gray-200/80 pt-8 pb-14 dark:border-zinc-800 ${
        compact ? "sm:pt-8 sm:pb-10" : "sm:pt-12 sm:pb-16"
      }`}
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start sm:gap-8">
        {/* Left Column: CONNECT, Social Icons with Tooltips, Quick Links, Copyright */}
        <div className="flex flex-col gap-3.5">
          <span className="font-sans text-xs font-semibold tracking-wider text-gray-400 uppercase dark:text-zinc-500">
            CONNECT
          </span>

          {/* Social Icons with downward tooltips */}
          <div className="flex flex-wrap items-center gap-2 text-slate-700 sm:gap-3 dark:text-zinc-400">
            {/* GitHub */}
            <div className="group/social relative inline-flex items-center justify-center">
              <a
                href="https://github.com/difvoerza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-slate-700 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                <Github
                  className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]"
                  strokeWidth={2}
                />
              </a>
              <span
                role="tooltip"
                className="pointer-events-none absolute top-full left-1/2 z-20 mt-1.5 -translate-x-1/2 rounded-md border border-gray-200/90 bg-white/95 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-gray-700 opacity-0 shadow-xs transition-all duration-200 group-hover/social:translate-y-0.5 group-hover/social:opacity-100 dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-300"
              >
                GitHub
              </span>
            </div>

            {/* LinkedIn */}
            <div className="group/social relative inline-flex items-center justify-center">
              <a
                href="https://linkedin.com/in/difvoerza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-700 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                <Linkedin
                  className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]"
                  strokeWidth={2}
                />
              </a>
              <span
                role="tooltip"
                className="pointer-events-none absolute top-full left-1/2 z-20 mt-1.5 -translate-x-1/2 rounded-md border border-gray-200/90 bg-white/95 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap text-gray-700 opacity-0 shadow-xs transition-all duration-200 group-hover/social:translate-y-0.5 group-hover/social:opacity-100 dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-300"
              >
                LinkedIn
              </span>
            </div>

            {/* Email button */}
            <div className="group/mail relative inline-flex items-center justify-center">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="relative flex cursor-pointer items-center text-slate-700 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                {emailCopied ? (
                  <Check
                    className="h-[17px] w-[17px] scale-110 text-emerald-600 transition-transform duration-200 sm:h-[18px] sm:w-[18px] dark:text-emerald-400"
                    strokeWidth={2.2}
                  />
                ) : (
                  <Mail
                    className="h-[17px] w-[17px] transition-transform duration-200 group-hover/mail:scale-110 sm:h-[18px] sm:w-[18px]"
                    strokeWidth={2}
                  />
                )}
              </button>

              <span
                role="tooltip"
                className={`pointer-events-none absolute top-full left-1/2 z-20 mt-1.5 -translate-x-1/2 rounded-md border border-gray-200/90 bg-white/95 px-2 py-0.5 text-[10px] font-medium whitespace-nowrap shadow-xs transition-all duration-200 dark:border-zinc-800 dark:bg-zinc-900/95 ${
                  emailCopied
                    ? "translate-y-0.5 text-emerald-600 opacity-100 dark:text-emerald-400"
                    : "text-gray-700 opacity-0 group-hover/mail:translate-y-0.5 group-hover/mail:opacity-100 dark:text-zinc-300"
                }`}
              >
                {emailCopied ? "Copied!" : "Email"}
              </span>
            </div>
          </div>

          {/* Text Links */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-light text-gray-600 sm:text-[13px] dark:text-zinc-400">
            <button
              type="button"
              onClick={() => {
                setActiveTab("profile");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="cursor-pointer underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:decoration-zinc-700 dark:hover:text-white dark:hover:decoration-white"
            >
              profile
            </button>

            <a
              href="/CV%20Difvo%20Erza%20Guritno.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-0.5 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:decoration-zinc-700 dark:hover:text-white dark:hover:decoration-white"
            >
              <span>CV</span>
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="mailto:difvoerza@gmail.com?subject=Internship%20%2F%20Collaboration%20Inquiry"
              className="group/collab inline-flex cursor-pointer items-center gap-0.5 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:decoration-zinc-700 dark:hover:text-white dark:hover:decoration-white"
            >
              <span>collab</span>
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover/collab:translate-x-0.5 group-hover/collab:-translate-y-0.5" />
            </a>

            <a
              href="mailto:difvoerza@gmail.com"
              className="underline decoration-gray-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black dark:decoration-zinc-700 dark:hover:text-white dark:hover:decoration-white"
            >
              difvoerza@gmail.com
            </a>
          </div>

          {/* Attribution / Copyright */}
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-zinc-500">
            <DifvoLogo
              aria-hidden="true"
              className="h-3.5 w-auto text-gray-800 dark:text-zinc-200"
            />
            <span className="font-semibold text-gray-800 dark:text-zinc-200">
              Difvo Erza Guritno
            </span>{" "}
            • ©{currentYear}
          </p>
        </div>

        {/* Right Column: Location & Live Time */}
        <div className="flex flex-col items-start gap-1 font-mono text-xs text-gray-500 sm:items-end sm:text-right dark:text-zinc-400">
          <div className="flex items-center gap-1.5">
            <a
              href={MAPS_SURABAYA_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Surabaya, Indonesia on Google Maps"
              className="underline decoration-dotted underline-offset-4 transition-colors hover:text-black dark:hover:text-white"
            >
              Surabaya, Indonesia
            </a>
            {currentTime && (
              <>
                <span className="select-none">•</span>
                <span className="tabular-nums">{currentTime}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
