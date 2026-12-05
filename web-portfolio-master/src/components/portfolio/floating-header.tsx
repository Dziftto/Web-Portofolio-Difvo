"use client";

import { HexagonLogo } from "./hexagon-logo";

export function FloatingHeader() {
  const handleLogoClick = () => {
    const heroSection = document.getElementById("about");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 left-0 z-50 p-6 xl:p-8">
      <button
        onClick={handleLogoClick}
        className="group relative flex h-12 w-12 items-center justify-center transition-transform duration-300 hover:scale-110 focus:outline-none"
        aria-label="Back to top"
      >
        <HexagonLogo size={36} />
      </button>
    </div>
  );
}
