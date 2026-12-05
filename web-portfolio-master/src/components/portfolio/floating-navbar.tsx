"use client";

import { motion } from "framer-motion";
import { Briefcase, Home, Layers, LayoutGrid, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

import { useIsClient } from "@/hooks/use-is-client";
import { useThemeTransition } from "@/hooks/use-theme-transition";

import { HexagonLogo } from "./hexagon-logo";

export function FloatingNavbar() {
  const [timeString, setTimeString] = useState<string>("");
  const mounted = useIsClient();
  const pathname = usePathname();
  const { isDark, toggleTheme } = useThemeTransition();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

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
        setTimeString(formatted);
      } catch {
        setTimeString("10:05 PM");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: "home", label: "Home", icon: Home, href: "/" },
    {
      id: "experience",
      label: "Experience",
      icon: Briefcase,
      href: "/experience",
    },
    { id: "projects", label: "Projects", icon: LayoutGrid, href: "/projects" },
    { id: "services", label: "Services", icon: Layers, href: "/services" },
  ];

  const getActiveId = () => {
    if (pathname === "/") return "home";
    const seg = pathname.split("/")[1];
    return seg ?? "home";
  };
  const activeId = getActiveId();

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 mx-auto flex max-w-7xl items-center justify-between px-4 pt-4 *:pointer-events-auto sm:pt-6 md:px-8">
      {/* Left: Brand Logo */}
      <Link
        href="/"
        className="group flex cursor-pointer items-center gap-2.5 transition-transform hover:scale-105"
        aria-label="Difvo Erza Guritno Home"
      >
        <HexagonLogo size={32} />
      </Link>

      {/* Center: Floating Dock Navigation */}
      <nav
        aria-label="Main Navigation"
        className="flex items-center gap-1 rounded-full border border-zinc-200/80 bg-white/80 p-1.5 shadow-xl backdrop-blur-2xl transition-colors duration-300 dark:border-white/15 dark:bg-black/60 dark:shadow-2xl"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          const isHovered = hoveredId === item.id;

          return (
            <Link
              key={item.id}
              href={item.href}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={[
                "relative flex cursor-pointer items-center justify-start overflow-hidden rounded-full transition-colors duration-200",
                "h-8 sm:h-9",
                isActive
                  ? "bg-zinc-950 text-white shadow-md dark:bg-white dark:text-zinc-950"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white",
              ].join(" ")}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {/* Icon — always fixed width */}
              <span className="flex size-8 shrink-0 items-center justify-center sm:size-9">
                <Icon className="h-4 w-4" />
              </span>

              {/* Label — animates maxWidth from 0 to content width */}
              <motion.span
                initial={false}
                animate={
                  isHovered
                    ? { maxWidth: 80, opacity: 1, marginRight: 10 }
                    : { maxWidth: 0, opacity: 0, marginRight: 0 }
                }
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden font-mono text-[10px] font-semibold whitespace-nowrap"
              >
                {item.label}
              </motion.span>
            </Link>
          );
        })}
      </nav>

      {/* Right: Location & Live Time + Theme Switcher Button */}
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-3.5 py-1.5 text-xs font-normal tracking-wide text-zinc-700 shadow-sm backdrop-blur-md sm:flex dark:border-white/10 dark:bg-black/40 dark:text-white/80">
          <span>Surabaya, Indonesia</span>
          {mounted && timeString && (
            <>
              <span className="text-zinc-400 dark:text-white/40">•</span>
              <span>{timeString}</span>
            </>
          )}
        </div>

        {/* Theme Switcher Toggle Button */}
        <button
          type="button"
          onClick={toggleTheme}
          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-zinc-950 text-white shadow-lg transition-all hover:scale-105 hover:opacity-90 dark:bg-white dark:text-zinc-950"
          aria-label="Toggle Theme"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {mounted ? (
            isDark ? (
              <Sun className="h-4 w-4 text-zinc-950" />
            ) : (
              <Moon className="h-4 w-4 text-white" />
            )
          ) : (
            <Sun className="h-4 w-4 text-zinc-950" />
          )}
        </button>
      </div>
    </header>
  );
}
