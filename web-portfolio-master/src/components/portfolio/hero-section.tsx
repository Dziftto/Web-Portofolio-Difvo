"use client";

import { Github, Linkedin } from "lucide-react";
import { useTheme } from "next-themes";
import React, { useEffect, useRef, useState } from "react";

import { useIsClient } from "@/hooks/use-is-client";

import { ExpandingArrowButton } from "../motion/expanding-arrow-button";
import LineWaves from "../ui/line-waves";
import { RevealOnScroll } from "./page-transition";

interface HeroSectionProps {
  onOpenContact: () => void;
  onOpenWorks?: () => void;
}

const ROLES = [
  "Informatics'28",
  "UI/UX Designer",
  "Front-End Dev",
  "Web Developer",
];

const SOCIAL_ITEMS = [
  {
    title: "GitHub",
    href: "https://github.com/difvoerza",
    icon: Github,
  },
  {
    title: "LinkedIn",
    href: "https://linkedin.com/in/difvoerza",
    icon: Linkedin,
  },
];

function TypewriterRoles() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = ROLES[roleIdx];

    if (!deleting && displayed.length < current.length) {
      timeoutRef.current = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        110
      );
    } else if (!deleting && displayed.length === current.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), 2400);
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length - 1)),
        55
      );
    } else if (deleting && displayed.length === 0) {
      timeoutRef.current = setTimeout(() => {
        setDeleting(false);
        setRoleIdx((prev) => (prev + 1) % ROLES.length);
      }, 500);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, deleting, roleIdx]);

  return (
    <div className="flex h-[1.3em] items-center">
      <span className="inline-flex items-center gap-2 font-mono text-3xl font-semibold tracking-tight text-[#FF5500] sm:text-4xl md:text-5xl lg:text-6xl">
        {displayed || "\u00A0"}
        <span
          className="inline-block h-[1.1em] w-[3px] animate-[blink_0.9s_step-end_infinite] bg-[#FF5500] align-middle"
          aria-hidden="true"
        />
      </span>
    </div>
  );
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const mounted = useIsClient();
  const { theme, resolvedTheme } = useTheme();
  const isDark = mounted ? resolvedTheme === "dark" || theme === "dark" : true;

  const handleContactClick = () => {
    if (typeof window !== "undefined") {
      window.location.href = "mailto:difvoerza@gmail.com";
    } else if (onOpenContact) {
      onOpenContact();
    }
  };

  return (
    <div
      id="home"
      className="relative flex h-dvh w-full flex-1 flex-col justify-center overflow-hidden pt-20 pb-16"
    >
      {/* WebGL Line Waves Background */}
      <div className="pointer-events-auto absolute inset-0 z-0 overflow-hidden">
        {mounted && (
          <LineWaves
            speed={0.3}
            innerLineCount={32}
            outerLineCount={36}
            warpIntensity={1}
            rotation={-45}
            edgeFadeWidth={0}
            colorCycleSpeed={1}
            brightness={isDark ? 0.35 : 0.65}
            color1="#FF5500"
            color2="#FF8833"
            color3="#E03A00"
            enableMouseInteraction
            mouseInfluence={2}
            lightMode={!isDark}
          />
        )}

        {/* Ambient Overlay Gradients */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-500/5 via-zinc-50/40 to-zinc-50/90 dark:from-transparent dark:via-[#1b1612]/50 dark:to-[#1b1612]" />
      </div>

      {/* Main Hero Content */}
      <main className="relative z-10 mx-auto my-auto mt-10 flex w-full max-w-7xl flex-col items-start px-6 pt-12 sm:mt-14 sm:px-8 sm:pt-16 lg:mt-16 lg:px-12 lg:pt-20">
        <RevealOnScroll
          className="flex flex-col items-start space-y-5 md:space-y-6"
          delay={0.05}
        >
          {/* Small Social Media Icon Buttons above Hi, I'm Kevin */}
          <div className="flex items-center gap-2.5 pb-1">
            {SOCIAL_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.title}
                  title={item.title}
                  className="flex size-8.5 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-zinc-700 shadow-sm backdrop-blur-md transition-all hover:scale-110 hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white sm:size-9 dark:border-white/15 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-[#FF5500] dark:hover:bg-[#FF5500] dark:hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <div className="space-y-3 sm:space-y-5">
            <h1 className="text-6xl leading-[0.98] font-normal tracking-[-0.035em] text-zinc-950 sm:text-7xl md:text-8xl lg:text-[104px] xl:text-[120px] dark:text-white">
              Hi, I&apos;m Difvo
            </h1>
            <div className="pt-2">
              <TypewriterRoles />
            </div>
          </div>

          <div className="pt-3 sm:pt-5">
            <ExpandingArrowButton onClick={handleContactClick}>
              Contact Me
            </ExpandingArrowButton>
          </div>
        </RevealOnScroll>
      </main>
    </div>
  );
}
