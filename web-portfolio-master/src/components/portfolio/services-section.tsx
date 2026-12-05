"use client";

import { Code2, Database, Layers, Server } from "lucide-react";
import React from "react";

import { RevealOnScroll } from "@/components/portfolio/page-transition";

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  icon: React.ElementType;
  techStack: string[];
  capabilities: string[];
}

export function ServicesSection() {
  const services: ServiceItem[] = [
    {
      id: "uiux",
      num: "01",
      title: "UI/UX Design",
      icon: Layers,
      techStack: [
        "Figma",
        "User Flows",
        "Wireframing",
        "Interactive Prototyping",
      ],
      capabilities: [
        "End-to-end application interface design in Figma—spanning user flows, wireframes, and interactive prototypes",
        "Clear visual hierarchy and data presentation enabling users to make rapid, informed decisions",
        "Responsive layout systems tailored for both desktop viewports and mobile navigation",
        "Close collaboration with engineering teams to translate design specs into implementation-ready components",
      ],
    },
    {
      id: "frontend",
      num: "02",
      title: "Front–End Development",
      icon: Code2,
      techStack: [
        "HTML / CSS",
        "JavaScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Vite",
      ],
      capabilities: [
        "Building responsive, accessible, and user-friendly web interfaces",
        "Crafting interactive UI modules including registration forms, service modals, master data tables, and reporting dashboards",
        "Integrating real-time client-side data updates without requiring full page reloads",
        "Component-driven development using React, Next.js, Tailwind CSS, Vite, and cross-platform Flutter",
      ],
    },
    {
      id: "backend-mvc",
      num: "03",
      title: "MVC Web Apps & API Integration",
      icon: Server,
      techStack: ["Laravel (Blade)", "PHP", "Python (Flask)", "REST API", "SQL"],
      capabilities: [
        "Developing and customizing MVC web applications using Laravel (Blade) and Flask",
        "Connecting dynamic client-side interfaces with backend services via REST APIs",
        "Refining backend exception handlers, authentication redirect validation, and real-time database queries",
        "Multi-language programming foundation across PHP, JavaScript, SQL, Python, Java, and Dart",
      ],
    },
    {
      id: "tools-cloud",
      num: "04",
      title: "Developer Tools & Cloud Storage",
      icon: Database,
      techStack: [
        "Supabase (Storage S3)",
        "Git",
        "Vercel",
        "Postman",
        "Docker",
        "Antigravity",
      ],
      capabilities: [
        "Integrating Supabase Storage (S3) with local storage fallback mechanisms for reliable document access",
        "Testing and validating REST API endpoints with Postman",
        "Version control workflows with Git and modern web deployments on Vercel",
        "Containerized development environments and AI-assisted workflows using Docker and Antigravity",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="relative z-10 w-full scroll-mt-20 bg-zinc-50 px-6 py-20 text-zinc-900 transition-colors duration-300 sm:px-10 sm:py-28 lg:px-12 dark:bg-[#1b1612] dark:text-white"
    >
      <div className="mx-auto max-w-6xl space-y-12 sm:space-y-16">
        {/* Header Title */}
        <RevealOnScroll delay={0}>
          <div className="flex items-center gap-3">
            <span className="size-2.5 rounded-full bg-[#FF5500] shadow-[0_0_10px_#FF5500]" />
            <h2 className="font-mono text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl md:text-4xl dark:text-white">
              Core Capabilities &amp; Technical Stack
            </h2>
          </div>
        </RevealOnScroll>

        {/* Unboxed Detailed Skills Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {services.map((service, index) => {
            const Icon = service.icon as React.ComponentType<{
              className?: string;
            }>;

            return (
              <RevealOnScroll key={service.id} delay={index * 0.08}>
                <div className="group relative flex flex-col justify-between space-y-6 rounded-2xl border border-zinc-200/80 bg-white/70 p-6 shadow-sm transition-all hover:border-[#FF5500]/50 hover:shadow-md sm:p-8 dark:border-white/10 dark:bg-zinc-950/70 dark:hover:border-[#FF5500]/40">
                  <div className="space-y-5">
                    {/* Number & Icon Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-[#FF5500]">
                        <Icon className="size-5.5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-zinc-400 dark:text-zinc-600">
                        [{service.num}]
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                      {service.title}
                    </h3>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {service.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Detailed Capabilities List */}
                    <ul className="space-y-2.5 pt-3 font-sans text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                      {service.capabilities.map((cap, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#FF5500]">
                            ›
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
