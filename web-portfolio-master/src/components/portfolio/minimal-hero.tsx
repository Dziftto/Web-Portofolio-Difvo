"use client";

import {
  Check,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

import { DifvoLogo } from "@/components/difvo-logo";
import { useEmojiRain } from "@/components/portfolio/emoji-rain";
import { MinimalAchievements } from "@/components/portfolio/minimal-achievements";
import { MinimalExperience } from "@/components/portfolio/minimal-experience";
import { MinimalSkills } from "@/components/portfolio/minimal-skills";
import { MinimalThemeToggle } from "@/components/portfolio/minimal-theme-toggle";
import { ProfileProjects } from "@/components/portfolio/profile-projects";
import { useTab } from "@/components/portfolio/tab-provider";
import { TiltImage } from "@/components/portfolio/tilt-image";
import { UnifiedActivityCalendar } from "@/components/portfolio/unified-activity-calendar";
import { copyText } from "@/utils/copy";

const CV_URL = "/CV%20Difvo%20Erza%20Guritno.pdf";
const MAPS_SURABAYA_URL =
  "https://www.google.com/maps/search/?api=1&query=Surabaya,+Indonesia";

import type { ProfileSection } from "@/components/portfolio/tab-provider";
export type { ProfileSection };

interface SidebarItem {
  id: ProfileSection;
  label: string;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: "about", label: "profile" },
  { id: "work", label: "work" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "achievements", label: "achieve" },
  { id: "contrib", label: "contrib" },
];

const ROLES = [
  "a UI/UX Designer",
  "a Front-End Developer",
  "a Full Stack Developer",
  "a Web Developer",
];

function AnimatedRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="relative inline-flex items-baseline overflow-hidden align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROLES[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block font-medium whitespace-nowrap text-slate-900 dark:text-zinc-100"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function AboutSection() {
  return (
    <div className="font-serif">
      <div className="mb-2 flex h-5 items-center justify-between sm:mb-2.5">
        <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
          who I am
        </h2>
      </div>
      <div className="max-w-xl space-y-1.5 font-serif text-[12px] leading-[1.65] text-slate-600 sm:space-y-2 sm:text-[13px] dark:text-zinc-400">
        <p>
          I&apos;m <AnimatedRole /> pursuing a Bachelor&apos;s degree in
          Informatics Engineering at{" "}
          <a
            href="https://www.unesa.ac.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-slate-900 underline decoration-slate-400 decoration-dashed underline-offset-3 transition-all hover:decoration-slate-900 hover:decoration-solid dark:text-zinc-100 dark:decoration-zinc-400 dark:hover:text-white dark:hover:decoration-white"
          >
            Universitas Negeri Surabaya
          </a>{" "}
          (
          <a
            href={MAPS_SURABAYA_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Open Surabaya, Indonesia on Google Maps"
            className="font-medium text-slate-900 underline decoration-slate-400 decoration-dashed underline-offset-3 transition-all hover:decoration-slate-900 hover:decoration-solid dark:text-zinc-100 dark:decoration-zinc-400 dark:hover:text-white dark:hover:decoration-white"
          >
            Surabaya, Indonesia
          </a>
          ), currently seeking internship opportunities in{" "}
          <span className="font-medium text-slate-900 sm:whitespace-nowrap dark:text-white">
            UI/UX Design, Front-End &amp; Full-Stack Development
          </span>
          .
        </p>

        <p>
          With over a year of hands-on experience designing interfaces in{" "}
          <span className="font-medium text-slate-900 dark:text-zinc-100">
            Figma
          </span>{" "}
          and building web applications using{" "}
          <span className="font-medium text-slate-900 dark:text-zinc-100">
            HTML, CSS, JavaScript, and PHP
          </span>
          , I work with modern frameworks including{" "}
          <span className="font-medium text-slate-900 dark:text-zinc-100">
            Laravel (Blade), React, Next.js, and Tailwind CSS
          </span>
          , alongside{" "}
          <span className="font-medium text-slate-900 dark:text-zinc-100">
            REST APIs and MVC architecture
          </span>
          .
        </p>

        <p>
          Communicative, adaptable both independently and in a team, and eager
          to learn and contribute to real-world projects.{" "}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cv inline-flex items-baseline font-medium whitespace-nowrap text-slate-900 underline decoration-slate-400 decoration-dashed underline-offset-3 transition-all hover:decoration-slate-900 hover:decoration-solid dark:text-zinc-100 dark:decoration-zinc-400 dark:hover:text-white dark:hover:decoration-white"
          >
            read my CV
            <span
              aria-hidden="true"
              className="ml-1 inline-block transition-transform duration-200 group-hover/cv:translate-x-0.5"
            >
              →
            </span>
          </a>
        </p>
      </div>
    </div>
  );
}

interface MinimalHeroProps {
  activeSection?: ProfileSection;
  onSectionChange?: (section: ProfileSection) => void;
}

export function MinimalHero({
  activeSection: externalActiveSection,
  onSectionChange,
}: MinimalHeroProps = {}) {
  const { setActiveTab, profileSection, setProfileSection } = useTab();
  const activeSection = externalActiveSection ?? profileSection;
  const setActiveSection = onSectionChange ?? setProfileSection;

  const [emailCopied, setEmailCopied] = useState(false);
  const waveRain = useEmojiRain("👋");

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    await copyText("difvoerza@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const isProjectsActive = activeSection === "projects";

  useEffect(() => {
    if (
      !isProjectsActive ||
      (typeof window !== "undefined" && window.innerWidth < 640)
    )
      return;

    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    return () => {
      html.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isProjectsActive]);

  return (
    <div className="w-full font-[family-name:var(--font-inter)]">
      {/* Top Row: Avatar on the left (96px + 28px = 124px column offset on sm+), Name & Info on the right */}
      <div className="flex w-full items-start gap-3 sm:gap-7">
        {/* Avatar: Fixed square ratio */}
        <div className="group relative h-14 w-14 shrink-0 sm:h-24 sm:w-24">
          <a
            href="mailto:difvoerza@gmail.com"
            aria-label="Send an email to Difvo Erza Guritno"
            className="relative block h-full w-full cursor-pointer"
          >
            <TiltImage className="relative h-full w-full overflow-hidden rounded-2xl border border-gray-200/80 bg-[#1b1612] dark:border-zinc-800">
              <Image
                src="/me.jpeg"
                alt="Difvo Erza Guritno"
                fill
                priority
                sizes="(max-width: 640px) 56px, 96px"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </TiltImage>
          </a>

          {/* Waving hand badge */}
          <div className="group/wave absolute -bottom-1 -left-1 sm:-bottom-1.5 sm:-left-1.5">
            <button
              type="button"
              onClick={waveRain.start}
              aria-label="Wave hello"
              className="block cursor-pointer text-lg leading-none transition-transform duration-300 select-none group-hover:scale-115 active:scale-95 sm:text-2xl"
            >
              👋
            </button>

            {/* Hover bubble */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-0 z-10 mb-2 origin-bottom-left translate-y-1 scale-90 rounded-xl border border-gray-200/80 bg-white px-2.5 py-1 text-xs font-medium whitespace-nowrap text-gray-700 opacity-0 transition-all duration-200 ease-out group-hover/wave:translate-y-0 group-hover/wave:scale-100 group-hover/wave:opacity-100 lg:top-1/2 lg:right-full lg:bottom-auto lg:left-auto lg:mr-2 lg:mb-0 lg:origin-right lg:translate-x-1 lg:-translate-y-1/2 lg:group-hover/wave:translate-x-0 lg:group-hover/wave:-translate-y-1/2 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              hi there!
              <span className="absolute top-full left-3 -mt-1 h-2 w-2 rotate-45 border-r border-b border-gray-200/80 bg-white lg:top-1/2 lg:right-0 lg:left-auto lg:mt-0 lg:-mr-1 lg:-translate-y-1/2 lg:border-t lg:border-b-0 dark:border-zinc-800 dark:bg-zinc-900" />
            </span>
          </div>
        </div>

        {/* Right Header Info */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Row: Greeting on the left, Theme Toggle & Brand Logo on the right */}
          <div className="flex items-center justify-between">
            <span className="font-serif text-sm leading-none font-normal text-slate-800 sm:text-base dark:text-zinc-200">
              Hi, I&apos;m
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <MinimalThemeToggle />
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-slate-300/80 dark:bg-zinc-700/80"
              />
              <span
                title="Difvo Erza Guritno"
                className="inline-flex h-7 items-center justify-center px-1 text-[#8c4e28] sm:h-8 dark:text-[#efe3cf]/90"
              >
                <DifvoLogo
                  aria-hidden="true"
                  className="h-4 w-auto sm:h-[18px]"
                />
              </span>
            </div>
          </div>
          <h1
            title="Difvo Erza Guritno"
            className="-mt-0.5 font-serif text-2xl leading-tight font-medium tracking-tight text-slate-900 sm:-mt-1 sm:text-3xl md:text-[34px] dark:text-zinc-100"
          >
            Difvo Erza Guritno
          </h1>
          <a
            href={MAPS_SURABAYA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link mt-0.5 inline-flex w-fit items-center gap-1.5 text-xs text-[#8c4e28] transition-colors hover:text-[#5a2e12] hover:underline sm:mt-1 sm:text-[13px] dark:text-[#efe3cf] dark:hover:text-white"
          >
            <MapPin className="h-3 w-3 text-[#8c4e28]/70 transition-colors group-hover/link:text-[#5a2e12] sm:h-3.5 sm:w-3.5 dark:text-[#efe3cf]/70 dark:group-hover/link:text-white" />
            <span>Surabaya, Indonesia · Informatics Engineering, UNESA</span>
          </a>

          {/* Social Icons Row */}
          <div className="mt-2 flex flex-wrap items-center gap-2 text-slate-700 sm:mt-2.5 sm:gap-3 dark:text-zinc-400">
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
                    : "translate-y-0 text-gray-700 opacity-0 group-hover/mail:translate-y-0.5 group-hover/mail:opacity-100 dark:text-zinc-300"
                }`}
              >
                {emailCopied ? "Copied! ✓" : "Copy email"}
              </span>
            </div>

            {/* Vertical Divider */}
            <span
              aria-hidden="true"
              className="mx-1 h-3.5 w-px bg-slate-300 sm:mx-1.5 dark:bg-zinc-700"
            />

            {/* Quick action hyperlinks */}
            <div className="flex items-center gap-1.5 text-xs font-light tracking-[-0.01em] sm:gap-2 sm:text-[13px]">
              <button
                type="button"
                onClick={() => setActiveTab("work")}
                className="cursor-pointer text-slate-800 underline decoration-slate-400 decoration-dashed underline-offset-3 transition-all hover:decoration-slate-900 hover:decoration-solid dark:text-zinc-200 dark:decoration-zinc-500 dark:hover:text-white dark:hover:decoration-white"
              >
                showcase
              </button>
              <span className="text-slate-300 dark:text-zinc-700">/</span>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-slate-800 underline decoration-slate-400 decoration-dashed underline-offset-3 transition-all hover:decoration-slate-900 hover:decoration-solid dark:text-zinc-200 dark:decoration-zinc-500 dark:hover:text-white dark:hover:decoration-white"
              >
                cv
              </a>
              <span className="text-slate-300 dark:text-zinc-700">/</span>
              <a
                href="mailto:difvoerza@gmail.com?subject=Internship%20%2F%20Collaboration%20Inquiry"
                className="group/collab inline-flex cursor-pointer items-center gap-0.5 text-slate-800 underline decoration-slate-400 decoration-dashed underline-offset-3 transition-all hover:decoration-slate-900 hover:decoration-solid dark:text-zinc-200 dark:decoration-zinc-500 dark:hover:text-white dark:hover:decoration-white"
              >
                <span>collab</span>
                <ChevronRight
                  className="h-3 w-3 transition-transform duration-200 group-hover/collab:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {waveRain.rain}

      {/* Content Row: 104px sidebar + 20px gap = 124px offset, aligning flush with header column */}
      <div className="mt-4 flex w-full flex-col sm:mt-4 sm:flex-row sm:items-start sm:gap-5">
        {/* Left Sidebar: Shown only on desktop (sm and up) */}
        <nav
          aria-label="Profile navigation"
          className="hidden font-sans sm:flex sm:w-[104px] sm:shrink-0 sm:flex-col sm:items-stretch sm:gap-1"
        >
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-md px-2.5 py-1 text-[11px] whitespace-nowrap transition-all sm:text-xs ${
                  isActive
                    ? "bg-[#b4532a] font-semibold text-white shadow-xs dark:bg-[#c0602f]"
                    : "font-normal text-neutral-700 hover:bg-neutral-900/5 hover:text-neutral-950 dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-100"
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <ChevronRight
                    className="h-3 w-3 shrink-0"
                    strokeWidth={1.75}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Section Content */}
        <div className="w-full min-w-0 flex-1">
          {/* Desktop view (sm and up): tab-switched sections */}
          <div className="hidden sm:block">
            {activeSection === "about" && <AboutSection />}

            {activeSection === "work" && (
              <div>
                <MinimalExperience hideHeader={false} />
              </div>
            )}

            {activeSection === "projects" && (
              <div>
                <ProfileProjects hideHeader={false} />
              </div>
            )}

            {activeSection === "skills" && (
              <div>
                <MinimalSkills hideHeader={false} />
              </div>
            )}

            {activeSection === "achievements" && (
              <div>
                <MinimalAchievements hideHeader={false} />
              </div>
            )}

            {activeSection === "contrib" && (
              <div>
                <UnifiedActivityCalendar />
              </div>
            )}
          </div>

          {/* Mobile view (< sm): continuous scroll */}
          <div className="block w-full space-y-10 sm:hidden">
            <AboutSection />
            <div className="w-full">
              <ProfileProjects hideHeader={false} />
            </div>
            <div className="w-full">
              <MinimalExperience hideHeader={false} />
            </div>
            <div className="w-full">
              <MinimalSkills hideHeader={false} />
            </div>
            <div className="w-full">
              <MinimalAchievements hideHeader={false} />
            </div>
            <div className="w-full">
              <UnifiedActivityCalendar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
