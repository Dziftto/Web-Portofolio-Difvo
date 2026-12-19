"use client";

import { X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";

import { useTab } from "@/components/portfolio/tab-provider";
import { cn } from "@/lib/utils";

interface TypographyProjectItem {
  id: string;
  title: string;
  oneLiner: string;
  link?: string;
  image?: string;
}

const PROJECTS_LIST: TypographyProjectItem[] = [
  {
    id: "hotel-dinar-pms",
    title: "Hotel Din.Ar PMS",
    oneLiner:
      "Web-based Hotel Property Management System (Next.js, TypeScript, Prisma, PostgreSQL/Supabase) for Front Desk, folio, cashier, room master, and Night Audit.",
  },
  {
    id: "satujarak",
    title: "SatuJarak",
    link: "https://satujarak.vercel.app/",
    oneLiner:
      "Digital village service portal for Desa Jarak with Supabase Storage (S3) & real-time Laravel Blade UI.",
  },
  {
    id: "posyandu-smart",
    title: "Posyandu Smart",
    oneLiner:
      "Responsive Laravel Blade web interface digitizing Posyandu health recording workflows in real time.",
  },
  {
    id: "deteksi-dini-kerusakan-jalan",
    title: "Deteksi Dini Kerusakan Jalan",
    link: "https://www.figma.com/proto/R1TBzB3lqOBMqJWTz8TYou/TIMTAM?node-id=235-94&starting-point-node-id=235%3A94&t=5zvd8P5UqSGQIZg5-1",
    oneLiner:
      "Figma UI/UX design & interactive prototype for satellite and drone-based early road damage detection.",
  },
];

interface ProfileProjectsProps {
  hideHeader?: boolean;
}

export function ProfileProjects({
  hideHeader = false,
}: ProfileProjectsProps = {}) {
  const { setActiveTab } = useTab();
  const [hoveredProject, setHoveredProject] =
    useState<TypographyProjectItem | null>(null);
  const [activeModalImage, setActiveModalImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 320,
    damping: 26,
    mass: 0.25,
  });
  const springY = useSpring(mouseY, {
    stiffness: 320,
    damping: 26,
    mass: 0.25,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleProjectClick = (item: TypographyProjectItem) => {
    if (item.link) {
      window.open(item.link, "_blank", "noopener,noreferrer");
    } else if (item.image) {
      setActiveModalImage({ src: item.image, title: item.title });
    } else {
      setActiveTab("work");
    }
  };

  return (
    <section id="projects" className="relative">
      {!hideHeader && (
        <div className="mb-2 flex h-5 items-center justify-between sm:mb-2.5">
          <h2 className="font-serif text-[11px] font-medium text-neutral-400 sm:text-xs dark:text-neutral-500">
            what I&apos;ve built
          </h2>
        </div>
      )}

      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredProject(null)}
        className="group/list relative flex flex-col rounded-xl border border-neutral-200/70 bg-white p-1 shadow-2xs dark:border-transparent dark:bg-[#2a211a]"
      >
        {PROJECTS_LIST.map((project) => (
          <div
            key={project.id}
            onMouseEnter={() => setHoveredProject(project)}
            onClick={() => handleProjectClick(project)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleProjectClick(project);
              }
            }}
            className={cn(
              "group/row flex flex-col gap-0.5 rounded-lg px-2.5 py-0.5 transition-colors duration-200 hover:bg-neutral-100/70 focus:outline-hidden sm:flex-row sm:items-baseline sm:gap-4 sm:px-3 sm:py-1 dark:hover:bg-white/[0.06]",
              project.image ? "cursor-none" : "cursor-pointer"
            )}
          >
            <div className="w-full sm:w-[210px] sm:shrink-0">
              <span className="font-sans text-[11px] font-medium text-neutral-900 transition-colors group-hover/row:font-semibold group-hover/row:text-black sm:text-xs dark:text-[#efe3cf] dark:group-hover/row:text-white">
                {project.title}
              </span>
            </div>

            <div className="flex flex-1 items-baseline justify-between gap-3">
              <p className="line-clamp-2 text-[10px] leading-relaxed font-light tracking-[-0.01em] text-neutral-500 transition-colors group-hover/row:text-neutral-700 sm:text-[11px] dark:text-[#a39482] dark:group-hover/row:text-neutral-300">
                {project.oneLiner}
              </p>
              <span
                className="shrink-0 text-[10px] text-neutral-400 opacity-0 transition-all duration-200 group-hover/row:translate-x-0.5 group-hover/row:opacity-100 sm:text-[11px] dark:text-neutral-500"
                aria-hidden="true"
              >
                ↗
              </span>
            </div>
          </div>
        ))}

        <AnimatePresence>
          {hoveredProject && hoveredProject.image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{
                opacity: 0,
                scale: 0.92,
                transition: { duration: 0.12 },
              }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              style={{
                position: "absolute",
                left: springX,
                top: springY,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                zIndex: 99,
              }}
              className="pointer-events-none hidden md:block"
            >
              <div className="w-[210px] overflow-hidden rounded-xl border border-zinc-200/90 bg-white/95 p-1.5 shadow-xl backdrop-blur-md sm:w-[240px] dark:border-white/15 dark:bg-[#121214]/95 dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-black/5 bg-zinc-100 dark:border-white/5 dark:bg-zinc-900">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={hoveredProject.id}
                      src={hoveredProject.image}
                      alt={hoveredProject.title}
                      initial={{ opacity: 0.4, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.4, scale: 0.98 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="h-full w-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pt-0.5 text-[10px] sm:gap-2 sm:text-[11px]">
        <button
          type="button"
          onClick={() => setActiveTab("work")}
          className="group inline-flex cursor-pointer items-center gap-1 font-light whitespace-nowrap text-neutral-400 transition-colors hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-200"
        >
          <span>explore full project showcase</span>
          <span className="transition-transform duration-200 group-hover:translate-x-0.5">
            ↗
          </span>
        </button>
      </div>

      {typeof document !== "undefined" &&
        activeModalImage &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/80 p-4 backdrop-blur-sm duration-200 fade-in sm:p-8"
            onClick={() => setActiveModalImage(null)}
          >
            <div
              className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-xl bg-zinc-900 shadow-2xl ring-1 ring-white/10 sm:aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModalImage(null)}
                className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-black/50 p-2 text-white backdrop-blur-md transition-colors hover:bg-black"
                aria-label="Close image"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeModalImage.src}
                alt={activeModalImage.title}
                className="h-full w-full object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
