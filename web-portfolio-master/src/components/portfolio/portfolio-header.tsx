"use client";

import { useEffect, useState } from "react";

import { DifvoLogo } from "@/components/difvo-logo";
import { MinimalThemeToggle } from "@/components/portfolio/minimal-theme-toggle";
import { PortfolioSearch } from "@/components/portfolio/portfolio-search";
import { useTab } from "@/components/portfolio/tab-provider";

export function PortfolioHeader() {
  const { activeTab, setActiveTab, resetTabScroll } = useTab();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 15);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => {
    if (activeTab === "profile") {
      const heroSection = document.getElementById("about");
      heroSection?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    resetTabScroll("profile");
    setActiveTab("profile");
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 w-full backdrop-blur-md transition-all duration-300 ${
        isScrolled
          ? "border-b border-gray-200/70 bg-[#f3ead8]/80 shadow-xs dark:border-zinc-800/70 dark:bg-[#1b1612]/80 dark:shadow-none"
          : "border-b border-transparent bg-[#f3ead8]/40 dark:bg-[#1b1612]/40"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[680px] items-center justify-between gap-2 px-3.5 py-1.5 sm:gap-2.5 sm:px-6 sm:py-2.5">
        <button
          onClick={handleLogoClick}
          className="group transition-opacity duration-300 hover:opacity-70 focus:outline-none"
          aria-label="Back to top"
        >
          <span className="inline-flex items-center gap-2 font-sans text-[15px] sm:text-base">
            <DifvoLogo className="h-4 w-auto text-gray-900 dark:text-white" />
            <span>
              <span className="font-bold text-gray-900 dark:text-white">
                difvo
              </span>
              <span className="font-thin text-gray-600 dark:text-zinc-400">
                erza.
              </span>
            </span>
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <PortfolioSearch />
          <MinimalThemeToggle />
        </div>
      </div>
    </header>
  );
}
