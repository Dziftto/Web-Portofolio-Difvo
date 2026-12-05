"use client";

import React, { useEffect, useState } from "react";

import { useTab } from "@/components/portfolio/tab-provider";

const SECTIONS = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "open-source", label: "open source" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

// A section becomes active once its top passes this fraction of the viewport.
const ACTIVATION_LINE = 0.35;

// Generous tolerance so short trailing sections (e.g. a compact bento grid)
// still get picked up even if their top never crosses ACTIVATION_LINE before
// the page runs out of room to scroll.
const BOTTOM_TOLERANCE = 160;

function findActiveSection(): SectionId {
  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - BOTTOM_TOLERANCE;
  if (nearBottom) return SECTIONS[SECTIONS.length - 1].id;

  const line = window.innerHeight * ACTIVATION_LINE;
  let active: SectionId = SECTIONS[0].id;
  for (const { id } of SECTIONS) {
    const element = document.getElementById(id);
    if (element && element.getBoundingClientRect().top <= line) active = id;
  }
  return active;
}

export function SectionNav() {
  const { activeTab } = useTab();
  const [activeId, setActiveId] = useState<SectionId>("about");

  useEffect(() => {
    if (activeTab !== "profile") return;

    let frame = 0;
    const update = () => {
      frame = 0;
      setActiveId(findActiveSection());
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Page height changes when the projects archive expands, without a scroll event.
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [activeTab]);

  const handleClick = (event: React.MouseEvent, id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (activeTab !== "profile") return null;

  return (
    <nav
      aria-label="Section navigation"
      className="fixed top-1/2 right-16 z-40 hidden -translate-y-1/2 xl:block 2xl:right-24"
    >
      <ul className="flex flex-col gap-3.5">
        {SECTIONS.map(({ id, label }) => {
          const isActive = id === activeId;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => handleClick(event, id)}
                aria-current={isActive ? "true" : undefined}
                className={`group flex items-center gap-2 text-xs font-bold transition-colors duration-300 ${
                  isActive
                    ? "text-gray-900 dark:text-zinc-100"
                    : "text-gray-400 hover:text-gray-700 dark:text-zinc-600 dark:hover:text-zinc-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-px bg-current transition-all duration-300 ease-out ${
                    isActive ? "w-3" : "w-0 group-hover:w-1.5"
                  }`}
                />
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
