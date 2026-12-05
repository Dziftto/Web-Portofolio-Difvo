"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

import { AmbientGlow } from "@/components/portfolio/ambient-glow";
import { ContactModal } from "@/components/portfolio/contact-modal";
import { ExperienceModal } from "@/components/portfolio/experience-modal";
import { FloatingNavbar } from "@/components/portfolio/floating-navbar";
import { LeatherFlanks } from "@/components/portfolio/leather-flanks";
import { LiquidTransitionProvider } from "@/components/portfolio/liquid-transition";
import { NowPlayingProvider } from "@/components/portfolio/now-playing-provider";
import { PageTransition } from "@/components/portfolio/page-transition";
import { TabProvider } from "@/components/portfolio/tab-provider";
import { WorksModal } from "@/components/portfolio/works-modal";
import { OPEN_CONTACT_EVENT, OPEN_WORKS_EVENT } from "@/lib/portfolio-events";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // The home page renders the Profile/Misc content as client-side tabs (no
  // route change), with its own sticky header. Other routes use the shared
  // floating navbar + footer below.
  const isHomePage = pathname === "/";

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isWorksOpen, setIsWorksOpen] = useState(false);
  const [experienceModalType, setExperienceModalType] = useState<
    "experience" | "about" | null
  >(null);

  useEffect(() => {
    const openContact = () => setIsContactOpen(true);
    const openWorks = () => setIsWorksOpen(true);
    window.addEventListener(OPEN_CONTACT_EVENT, openContact);
    window.addEventListener(OPEN_WORKS_EVENT, openWorks);
    return () => {
      window.removeEventListener(OPEN_CONTACT_EVENT, openContact);
      window.removeEventListener(OPEN_WORKS_EVENT, openWorks);
    };
  }, []);

  return (
    <LiquidTransitionProvider>
      <div className="relative flex min-h-screen w-full flex-col bg-[#f3ead8] grain font-[family-name:var(--font-inter)] text-gray-900 selection:bg-gray-900 selection:text-white dark:bg-[#1b1612] dark:text-zinc-100 dark:selection:bg-white dark:selection:text-zinc-900">
        <AmbientGlow />
        <LeatherFlanks />
        <TabProvider>
          {!isHomePage && <FloatingNavbar />}

          <NowPlayingProvider>
            <PageTransition>
              <main className="relative z-10 flex flex-1 flex-col">
                {children}
              </main>
            </PageTransition>
          </NowPlayingProvider>
        </TabProvider>

        {/* Global Footer (shown on subpages only) */}
        {!isHomePage && (
          <footer className="relative z-10 mx-auto mt-auto flex w-full max-w-7xl shrink-0 flex-col items-center justify-between gap-2 border-t border-zinc-200/80 px-6 py-3 text-xs text-zinc-500 sm:flex-row sm:px-8 lg:px-12 dark:border-white/10 dark:text-zinc-400">
            <p>
              © {new Date().getFullYear()} Difvo Erza Guritno. All rights
              reserved.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.location.href = "mailto:difvoerza@gmail.com";
                  }
                }}
                className="cursor-pointer transition-colors hover:text-zinc-950 dark:hover:text-zinc-200"
              >
                difvoerza@gmail.com
              </button>
              <span>•</span>
              <span>Surabaya, Indonesia</span>
            </div>
          </footer>
        )}

        {/* Global Modals */}
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
        <WorksModal
          isOpen={isWorksOpen}
          onClose={() => setIsWorksOpen(false)}
        />
        {experienceModalType && (
          <ExperienceModal
            isOpen={true}
            type={experienceModalType}
            onClose={() => setExperienceModalType(null)}
          />
        )}
      </div>
    </LiquidTransitionProvider>
  );
}
