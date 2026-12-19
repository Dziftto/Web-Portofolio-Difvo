"use client";

import Image from "next/image";
import React, { useState } from "react";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { cn } from "@/lib/utils";

import { RevealOnScroll } from "./page-transition";
import { type ProjectDetail, ProjectDetailModal } from "./project-detail-modal";

interface ProjectsGridSectionProps {
  onOpenProject?: (project: ProjectDetail) => void;
  onOpenContact?: () => void;
}

const ORANGE = "#FF5500";

/** Project screenshot as the card header; no image → neutral placeholder. */
function ProjectHeader({ project }: { project: ProjectDetail }) {
  if (project.image) {
    return (
      <div className="relative min-h-[8rem] w-full flex-1 overflow-hidden rounded-xl">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover/bento:scale-105"
        />
      </div>
    );
  }

  return null;
}

const SHOWCASE_PROJECTS: ProjectDetail[] = [
  {
    id: "hotel-dinar-pms",
    title: "Hotel Din.Ar — Hotel PMS",
    category: "Next.js · TypeScript · Prisma · Supabase",
    badge: "Full-Stack PMS",
    link: "#",
    period: "Full-Stack Web Development",
    skills: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
      "Prisma ORM",
      "Vercel",
      "Vitest",
      "ESLint",
    ],
    description: `Sistem manajemen operasional hotel berbasis web (Property Management System) untuk mengelola alur Front Desk, reservasi, tagihan tamu (folio), kasir, master kamar, hingga laporan laba kas harian dan Night Audit. Dibangun dengan Next.js, TypeScript, Prisma ORM, dan PostgreSQL (Supabase), serta di-deploy di Vercel.`,
    highlights: [
      "Front Desk & Reservasi: Check-in/check-out real-time, kalkulasi otomatis biaya menginap & denda late check-out berbasis WIB, serta cetak nota Thermal (80mm & 58mm) dan A4.",
      "Folio & Kasir: Rincian tagihan tamu (room charge, F&B, laundry, biaya tambahan) dan pembayaran multi-metode (Tunai, Transfer, RedDoorz/OTA) dengan kalkulasi sisa tagihan otomatis.",
      "Manajemen Data Tamu: Buku tamu & KTP terenkripsi di sisi database, pencarian real-time (nama, telepon, KTP), dan soft-delete untuk menjaga keutuhan histori.",
      "Master Kamar & Daftar Tarif: CRUD tipe & unit kamar, status kesiapan kamar (Tersedia, Terisi, Out of Order), dan pengaturan tarif per tipe kamar.",
      "Keuangan Harian & Night Audit: Dasbor Daily Flash & Laba Kas Harian (okupansi, uang masuk per metode, kas kecil, arus kas MTD/YTD), pengeluaran operasional, dan Tutup Hari (Night Audit).",
      "Keamanan & Kontrol Akses: Autentikasi berbasis sesi dengan proteksi CSRF & Audit Log, Financial Key, enkripsi data sensitif tamu, serta Row-Level Security (RLS) pada PostgreSQL.",
    ],
  },
  {
    id: "satujarak",
    title: "SatuJarak",
    category: "Laravel · Supabase S3 · Blade",
    badge: "Sep – Nov 2026",
    link: "https://satujarak.vercel.app/",
    period: "September 2026 – November 2026",
    skills: [
      "Laravel",
      "PHP",
      "Supabase Storage S3",
      "Blade",
      "JavaScript",
      "CSS",
    ],
    description: `Digital village service portal for Desa Jarak integrating Supabase Storage (S3) with local fallback, real-time submission data queries, and customized Laravel Blade service modals, village potential showcase, and mobile admin navigation.`,
  },
  {
    id: "posyandu-smart",
    title: "Posyandu Smart",
    category: "Front-End Web Development",
    badge: "Sep – Oct 2026",
    link: "#",
    period: "September 2026 – October 2026",
    skills: ["Laravel Blade", "HTML", "CSS", "JavaScript"],
    description: `Designed and implemented a responsive web interface across participant registration, health worker (kader) master data management, report recapitulation dashboards, and real-time client-side updates.`,
  },
  {
    id: "deteksi-dini-kerusakan-jalan",
    title: "Deteksi Dini Kerusakan Jalan",
    category: "UI/UX Design",
    badge: "Jul – Oct 2025",
    link: "https://www.figma.com/proto/R1TBzB3lqOBMqJWTz8TYou/TIMTAM?node-id=235-94&starting-point-node-id=235%3A94&t=5zvd8P5UqSGQIZg5-1",
    period: "July 2025 – October 2025",
    skills: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
    description: `End-to-end UI/UX design in Figma for an early road damage and hazard detection application powered by satellite and drone imagery, spanning user flows, wireframes, and an interactive prototype.`,
  },
];

export function ProjectsGridSection({
  onOpenProject,
  onOpenContact,
}: ProjectsGridSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpen = (project: ProjectDetail) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    if (onOpenProject) onOpenProject(project);
  };

  const spanClass = () => "";

  return (
    <section
      id="projects"
      className="relative w-full scroll-mt-20 bg-white px-6 py-20 text-zinc-950 sm:px-10 sm:py-28 lg:px-12 dark:bg-[#1b1612] dark:text-white"
    >
      <div className="mx-auto max-w-7xl space-y-12 sm:space-y-16">
        {/* Header */}
        <RevealOnScroll delay={0}>
          <div className="flex items-center gap-3">
            <span className="size-2.5 rounded-full bg-[#FF5500] shadow-[0_0_10px_#FF5500]" />
            <h2 className="font-mono text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl md:text-4xl dark:text-white">
              Project Showcase
            </h2>
          </div>
        </RevealOnScroll>

        {/* Bento Grid */}
        <BentoGrid>
          {SHOWCASE_PROJECTS.map((project) => (
            <BentoGridItem
              key={project.id}
              title={<span className="line-clamp-2">{project.title}</span>}
              description={
                <span className="flex flex-col gap-2">
                  <span className="line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.description}
                  </span>
                  <ul className="flex flex-wrap gap-1">
                    {project.skills.slice(0, 3).map((skill) => (
                      <li
                        key={skill}
                        className="border border-zinc-200 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </span>
              }
              header={<ProjectHeader project={project} />}
              icon={
                <span className="text-xs font-bold tracking-[0.15em] text-zinc-400 uppercase">
                  {project.category}
                </span>
              }
              className={cn(spanClass(), "cursor-pointer")}
              onClick={() => handleOpen(project)}
            />
          ))}
        </BentoGrid>

        {/* CTA */}
        <RevealOnScroll delay={0.05}>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Looking for a UI/UX Design or Front-End Development intern?
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              className="cursor-pointer px-6 py-3 font-mono text-xs font-bold text-white transition-opacity hover:opacity-85"
              style={{ backgroundColor: ORANGE }}
            >
              START A CONVERSATION →
            </button>
          </div>
        </RevealOnScroll>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onOpenContact={onOpenContact}
      />
    </section>
  );
}
