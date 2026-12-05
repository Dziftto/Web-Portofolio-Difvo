"use client";

import { Command as Cmdk } from "cmdk";
import {
  Briefcase,
  Building2,
  Command as CommandIcon,
  CornerDownLeft,
  Download,
  FolderGit2,
  Github,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  Search,
  SunMoon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import React, {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";

import { type TabId, useTab } from "@/components/portfolio/tab-provider";
import { PROJECTS } from "@/features/profile/data/projects";
import { startLenis, stopLenis } from "@/hooks/use-lenis";
import { copyText } from "@/utils/copy";

const emptySubscribe = () => () => {};

// Strict contiguous search filter to prevent loose fuzzy false-positives
function commandFilter(
  value: string,
  search: string,
  keywords?: string[]
): number {
  const query = search.trim().toLowerCase();
  if (!query) return 1;

  const val = value.toLowerCase();

  // 1. Exact match on title
  if (val === query) return 1;

  // 2. Title starts with query
  if (val.startsWith(query)) return 0.95;

  // 3. Any word in title starts with query
  const valWords = val.split(/[\s\-_\/]+/);
  if (valWords.some((w) => w.startsWith(query))) return 0.9;

  // 4. Contiguous substring within title
  if (val.includes(query)) return 0.8;

  // 5. Keyword contiguous / prefix matching
  if (keywords && keywords.length > 0) {
    for (const kw of keywords) {
      const k = kw.trim().toLowerCase();
      if (!k) continue;
      if (k === query) return 0.75;
      if (k.startsWith(query)) return 0.7;
      const kwWords = k.split(/[\s\-_\/]+/);
      if (kwWords.some((w) => w.startsWith(query))) return 0.65;
      if (k.includes(query)) return 0.55;
    }
  }

  return 0;
}

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  keywords?: string[];
  onSelect: () => void;
}

export function PortfolioSearch() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const { setActiveTab, setProfileSection } = useTab();
  const { resolvedTheme, setTheme } = useTheme();

  // Completely freeze page scroll and Lenis when modal is open
  useEffect(() => {
    if (!open) return;

    stopLenis();
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // Non-passive wheel and touchmove listeners to strictly prevent scrolling outside modal
    const preventScrollOutside = (e: WheelEvent | TouchEvent) => {
      const modal = document.getElementById("search-modal-content");
      if (modal && modal.contains(e.target as Node)) {
        return;
      }
      e.preventDefault();
    };

    window.addEventListener("wheel", preventScrollOutside, { passive: false });
    window.addEventListener("touchmove", preventScrollOutside, {
      passive: false,
    });

    return () => {
      startLenis();
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("wheel", preventScrollOutside);
      window.removeEventListener("touchmove", preventScrollOutside);
    };
  }, [open]);

  // Global keyboard shortcuts (Cmd+K, Ctrl+K, '/')
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key === "/" && !open)
      ) {
        const target = e.target;
        if (
          target instanceof HTMLElement &&
          (target.isContentEditable ||
            target instanceof HTMLInputElement ||
            target instanceof HTMLTextAreaElement ||
            target instanceof HTMLSelectElement)
        ) {
          return;
        }

        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleNavigate = useCallback(
    (tab: TabId, targetId?: string) => {
      setOpen(false);
      if (tab === "profile" && targetId === "experience") {
        setProfileSection("work");
      } else if (tab === "profile" && !targetId) {
        setProfileSection("about");
      }
      setActiveTab(tab);
      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          el?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [setActiveTab, setProfileSection]
  );

  const navigationItems: SearchItem[] = [
    {
      id: "nav-home",
      title: "Go to Profile",
      subtitle: "Bio, experience, education, projects & technical skills",
      icon: Home,
      keywords: ["home", "profile", "about", "bio", "difvo", "erza"],
      onSelect: () => handleNavigate("profile"),
    },
    {
      id: "nav-experience",
      title: "Go to Experience & Education",
      subtitle:
        "UKM Broadcasting Kampus 5 UNESA & Informatics Engineering at UNESA",
      icon: Briefcase,
      keywords: [
        "experience",
        "education",
        "work",
        "organization",
        "ukm",
        "broadcasting",
        "unesa",
      ],
      onSelect: () => handleNavigate("profile", "experience"),
    },
    {
      id: "nav-work",
      title: "Go to Selected Projects",
      subtitle: "UI/UX design & web application showcase",
      icon: FolderGit2,
      keywords: ["projects", "work", "showcase", "figma", "laravel"],
      onSelect: () => handleNavigate("work"),
    },
  ];

  const experienceItems: SearchItem[] = [
    {
      id: "exp-ukm-broadcasting",
      title: "UKM Broadcasting Kampus 5 UNESA",
      subtitle: "Head of Creative Division (May 2025 – Jan 2026)",
      icon: Building2,
      keywords: [
        "ukm",
        "broadcasting",
        "unesa",
        "creative",
        "head of creative",
        "kampus 5",
      ],
      onSelect: () => handleNavigate("profile", "experience"),
    },
    {
      id: "edu-unesa",
      title: "Universitas Negeri Surabaya",
      subtitle: "B.Sc. in Informatics Engineering (Aug 2024 – Present)",
      icon: GraduationCap,
      keywords: [
        "unesa",
        "universitas negeri surabaya",
        "informatics engineering",
        "education",
      ],
      onSelect: () => handleNavigate("profile", "experience"),
    },
  ];

  // Dynamic project items mapped directly from PROJECTS data
  const projectItems: SearchItem[] = PROJECTS.map((proj) => {
    const isExternal =
      Boolean(proj.link) && proj.link !== "#" && proj.link.startsWith("http");

    return {
      id: `proj-${proj.id}`,
      title: proj.title,
      subtitle: proj.description || proj.category || "Project details",
      icon: FolderGit2,
      keywords: [
        proj.id,
        ...(proj.skills || []),
        ...(proj.category ? [proj.category] : []),
        ...(proj.badge ? [proj.badge] : []),
      ],
      onSelect: () => {
        setOpen(false);
        if (isExternal) {
          window.open(proj.link, "_blank", "noopener,noreferrer");
        } else {
          handleNavigate("work");
        }
      },
    };
  });

  const actionItems: SearchItem[] = [
    {
      id: "act-cv",
      title: "Open / Download CV",
      subtitle: "Difvo Erza Guritno — Curriculum Vitae (PDF)",
      icon: Download,
      keywords: ["cv", "resume", "curriculum vitae", "pdf", "download"],
      onSelect: () => {
        setOpen(false);
        window.open("/CV%20Difvo%20Erza%20Guritno.pdf", "_blank");
      },
    },
    {
      id: "act-email",
      title: "Copy Email Address",
      subtitle: "difvoerza@gmail.com",
      icon: Mail,
      keywords: ["email", "contact", "copy", "mail", "difvoerza@gmail.com"],
      onSelect: () => {
        setOpen(false);
        copyText("difvoerza@gmail.com");
        toast.success("Email copied to clipboard!");
      },
    },
    {
      id: "act-theme",
      title: "Toggle Appearance Theme",
      subtitle: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} mode`,
      icon: SunMoon,
      keywords: ["theme", "dark", "light", "appearance", "mode"],
      onSelect: () => {
        setOpen(false);
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      },
    },
    {
      id: "act-github",
      title: "GitHub Profile",
      subtitle: "github.com/difvoerza",
      icon: Github,
      keywords: ["github", "repos", "code", "difvoerza"],
      onSelect: () => {
        setOpen(false);
        window.open("https://github.com/difvoerza", "_blank");
      },
    },
    {
      id: "act-linkedin",
      title: "LinkedIn Profile",
      subtitle: "linkedin.com/in/difvoerza",
      icon: Linkedin,
      keywords: ["linkedin", "network", "connect", "difvoerza"],
      onSelect: () => {
        setOpen(false);
        window.open("https://linkedin.com/in/difvoerza", "_blank");
      },
    },
  ];

  return (
    <>
      {/* Search trigger button placed to the left of the theme toggle */}
      <button
        type="button"
        disabled={open}
        onClick={() => setOpen(true)}
        className={`group flex h-7 items-center justify-between gap-2 rounded-xl border border-gray-200/90 bg-white/95 px-2 text-xs text-gray-500 shadow-2xs backdrop-blur-xs transition-all hover:border-gray-300 hover:bg-white hover:text-gray-900 focus:outline-hidden sm:h-[30px] sm:w-64 sm:px-3 md:w-72 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200 ${
          open ? "pointer-events-none cursor-default opacity-30" : ""
        }`}
        aria-label="Search"
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Search className="h-3.5 w-3.5 text-gray-400 transition-colors group-hover:text-gray-600 dark:text-zinc-500 dark:group-hover:text-zinc-300" />
          <span className="font-sans font-medium text-gray-600 dark:text-zinc-300">
            search...
          </span>
        </div>
        <kbd className="inline-flex h-4 items-center gap-0.5 rounded-md border border-gray-200/80 bg-gray-50/80 px-1 font-mono text-[10px] text-gray-500 select-none sm:h-4.5 sm:gap-1 sm:px-1.5 sm:text-[11px] dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-400">
          <CommandIcon className="h-2.5 w-2.5" />
          <span>k</span>
        </kbd>
      </button>

      {/* Command Palette Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div
                data-lenis-prevent="true"
                className="fixed inset-0 z-[100] flex items-start justify-center p-3 sm:p-4 sm:pt-[10vh]"
              >
                {/* Backdrop with smooth blur fade */}
                <motion.div
                  key="search-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  onClick={() => setOpen(false)}
                  aria-hidden="true"
                  className="fixed inset-0 bg-black/40 backdrop-blur-md"
                />

                {/* Modal Card with scroll isolation and Lenis prevent */}
                <motion.div
                  id="search-modal-content"
                  key="search-modal"
                  data-lenis-prevent="true"
                  initial={{ opacity: 0, scale: 0.96, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  onWheel={(e) => {
                    e.stopPropagation();
                  }}
                  onTouchMove={(e) => {
                    e.stopPropagation();
                  }}
                  className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-gray-200/90 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#121215]"
                >
                  <Cmdk
                    loop
                    filter={commandFilter}
                    className="flex h-full w-full flex-col text-zinc-900 dark:text-zinc-100"
                  >
                    {/* Input Header */}
                    <div className="flex h-13 items-center gap-3 border-b border-gray-100 px-4 dark:border-zinc-800/80">
                      <Search className="h-4.5 w-4.5 shrink-0 text-gray-400 dark:text-zinc-500" />
                      <Cmdk.Input
                        autoFocus
                        value={query}
                        onValueChange={setQuery}
                        placeholder="search..."
                        className="flex h-10 w-full bg-transparent font-sans text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-zinc-100 dark:placeholder:text-zinc-500"
                      />
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="cursor-pointer rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 font-mono text-[10px] text-gray-400 select-none hover:text-gray-600 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-500 dark:hover:text-zinc-300"
                      >
                        ESC
                      </button>
                    </div>

                    {/* Content List with Lenis prevent and overscroll containment */}
                    <Cmdk.List
                      data-lenis-prevent="true"
                      className="max-h-[380px] overflow-y-auto overscroll-contain scroll-smooth p-2"
                    >
                      <Cmdk.Empty className="py-10 text-center font-mono text-xs text-gray-400 dark:text-zinc-500">
                        No results found.
                      </Cmdk.Empty>

                      {/* 1. Navigation */}
                      <Cmdk.Group
                        heading="NAVIGATION"
                        className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-gray-400 dark:[&_[cmdk-group-heading]]:text-zinc-500"
                      >
                        {navigationItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Cmdk.Item
                              key={item.id}
                              value={item.title}
                              keywords={item.keywords}
                              onSelect={item.onSelect}
                              className="group flex cursor-pointer items-center justify-between gap-3.5 rounded-xl px-3 py-2 text-sm transition-colors select-none data-[selected=true]:bg-black/[0.05] dark:data-[selected=true]:bg-white/[0.07]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-white text-gray-700 shadow-2xs dark:border-zinc-700/70 dark:bg-zinc-800/80 dark:text-zinc-200">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div className="flex min-w-0 flex-col">
                                  <span className="truncate text-[13px] font-semibold text-gray-900 dark:text-zinc-100">
                                    {item.title}
                                  </span>
                                  <span className="truncate text-xs text-gray-500 dark:text-zinc-400">
                                    {item.subtitle}
                                  </span>
                                </div>
                              </div>
                              <CornerDownLeft className="h-4 w-4 shrink-0 text-gray-400 opacity-0 transition-opacity group-data-[selected=true]:opacity-100 dark:text-zinc-500" />
                            </Cmdk.Item>
                          );
                        })}
                      </Cmdk.Group>

                      {/* 2. Experience & Education */}
                      <Cmdk.Group
                        heading="EXPERIENCE & EDUCATION"
                        className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-gray-400 dark:[&_[cmdk-group-heading]]:text-zinc-500"
                      >
                        {experienceItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Cmdk.Item
                              key={item.id}
                              value={item.title}
                              keywords={item.keywords}
                              onSelect={item.onSelect}
                              className="group flex cursor-pointer items-center justify-between gap-3.5 rounded-xl px-3 py-2 text-sm transition-colors select-none data-[selected=true]:bg-black/[0.05] dark:data-[selected=true]:bg-white/[0.07]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-white text-gray-700 shadow-2xs dark:border-zinc-700/70 dark:bg-zinc-800/80 dark:text-zinc-200">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div className="flex min-w-0 flex-col">
                                  <span className="truncate text-[13px] font-semibold text-gray-900 dark:text-zinc-100">
                                    {item.title}
                                  </span>
                                  <span className="truncate text-xs text-gray-500 dark:text-zinc-400">
                                    {item.subtitle}
                                  </span>
                                </div>
                              </div>
                              <CornerDownLeft className="h-4 w-4 shrink-0 text-gray-400 opacity-0 transition-opacity group-data-[selected=true]:opacity-100 dark:text-zinc-500" />
                            </Cmdk.Item>
                          );
                        })}
                      </Cmdk.Group>

                      {/* 3. Projects */}
                      <Cmdk.Group
                        heading="PROJECTS"
                        className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-gray-400 dark:[&_[cmdk-group-heading]]:text-zinc-500"
                      >
                        {projectItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Cmdk.Item
                              key={item.id}
                              value={item.title}
                              keywords={item.keywords}
                              onSelect={item.onSelect}
                              className="group flex cursor-pointer items-center justify-between gap-3.5 rounded-xl px-3 py-2 text-sm transition-colors select-none data-[selected=true]:bg-black/[0.05] dark:data-[selected=true]:bg-white/[0.07]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-white text-gray-700 shadow-2xs dark:border-zinc-700/70 dark:bg-zinc-800/80 dark:text-zinc-200">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div className="flex min-w-0 flex-col">
                                  <span className="truncate text-[13px] font-semibold text-gray-900 dark:text-zinc-100">
                                    {item.title}
                                  </span>
                                  <span className="truncate text-xs text-gray-500 dark:text-zinc-400">
                                    {item.subtitle}
                                  </span>
                                </div>
                              </div>
                              <CornerDownLeft className="h-4 w-4 shrink-0 text-gray-400 opacity-0 transition-opacity group-data-[selected=true]:opacity-100 dark:text-zinc-500" />
                            </Cmdk.Item>
                          );
                        })}
                      </Cmdk.Group>

                      {/* 4. Actions & Links */}
                      <Cmdk.Group
                        heading="ACTIONS & CONNECT"
                        className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-gray-400 dark:[&_[cmdk-group-heading]]:text-zinc-500"
                      >
                        {actionItems.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Cmdk.Item
                              key={item.id}
                              value={item.title}
                              keywords={item.keywords}
                              onSelect={item.onSelect}
                              className="group flex cursor-pointer items-center justify-between gap-3.5 rounded-xl px-3 py-2 text-sm transition-colors select-none data-[selected=true]:bg-black/[0.05] dark:data-[selected=true]:bg-white/[0.07]"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200/80 bg-white text-gray-700 shadow-2xs dark:border-zinc-700/70 dark:bg-zinc-800/80 dark:text-zinc-200">
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div className="flex min-w-0 flex-col">
                                  <span className="truncate text-[13px] font-semibold text-gray-900 dark:text-zinc-100">
                                    {item.title}
                                  </span>
                                  <span className="truncate text-xs text-gray-500 dark:text-zinc-400">
                                    {item.subtitle}
                                  </span>
                                </div>
                              </div>
                              <CornerDownLeft className="h-4 w-4 shrink-0 text-gray-400 opacity-0 transition-opacity group-data-[selected=true]:opacity-100 dark:text-zinc-500" />
                            </Cmdk.Item>
                          );
                        })}
                      </Cmdk.Group>
                    </Cmdk.List>

                    {/* Footer */}
                    <div className="flex items-center justify-between border-t border-gray-100 px-4 py-2.5 font-mono text-[11px] text-gray-400 select-none dark:border-zinc-800/80 dark:text-zinc-500">
                      <div className="flex items-center gap-2">
                        <span>↑↓ navigate</span>
                        <span>·</span>
                        <span>Enter select</span>
                      </div>
                      <div>
                        <span>ESC close</span>
                      </div>
                    </div>
                  </Cmdk>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
