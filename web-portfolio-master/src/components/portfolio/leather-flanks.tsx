import Image from "next/image";
import React from "react";

/**
 * Realistic handcrafted leather stitching line matching the uploaded sample.
 * Uses an SVG repeating pattern with needle punctures, curved thread capsules,
 * and 3D metallic-waxed honey gold gradients for authentic leathercraft fidelity.
 */
function RealisticStitch({ side }: { side: "left" | "right" }) {
  const patternId = `leather-stitch-${side}`;
  const gradientId = `thread-grad-${side}`;

  return (
    <svg
      className={`absolute top-0 bottom-0 ${
        side === "left"
          ? "right-3.5 sm:right-4 md:right-5"
          : "left-3.5 sm:left-4 md:left-5"
      } pointer-events-none h-full w-[14px] select-none`}
      aria-hidden="true"
    >
      <defs>
        {/* Waxed thread cylindrical gradient matching the leather sample */}
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#966c42" />
          <stop offset="35%" stopColor="#d8b788" />
          <stop offset="70%" stopColor="#ebd3a8" />
          <stop offset="100%" stopColor="#80562e" />
        </linearGradient>

        {/* 26px repeating stitch pattern matching sample spacing */}
        <pattern
          id={patternId}
          width="14"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          {/* Needle puncture depression in the leather */}
          <rect
            x="4"
            y="0"
            width="4.2"
            height="26"
            rx="2.1"
            fill="#160803"
            opacity="0.85"
          />
          {/* Tactile thread stitch capsule */}
          <rect
            x="3.8"
            y="3"
            width="4.6"
            height="16"
            rx="2.3"
            fill={`url(#${gradientId})`}
          />
        </pattern>
      </defs>
      <rect width="14" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * Compact 3D handcrafted leather clasp (lidah/tab kulit) on the right edge.
 * Scaled down further ("kecilin lagi") for a minimal, sleek bookmark tab proportion,
 * styled with the real leather grain texture and the 3D terracotta button.
 */
function LeatherClasp() {
  return (
    <div className="pointer-events-auto absolute top-14 right-0 z-50 sm:top-16 md:top-20">
      <div
        className="relative flex h-11 w-16 items-center rounded-l-full bg-[#381e11] shadow-[-4px_6px_14px_rgba(0,0,0,0.65)] sm:h-12 sm:w-18 md:h-13 md:w-20"
        style={{
          backgroundImage: "url('/images/leather-texture.png')",
          backgroundRepeat: "repeat",
        }}
      >
        {/* Dark leather burnish overlay on top & bottom edges */}
        <div className="pointer-events-none absolute inset-0 rounded-l-full bg-gradient-to-b from-black/25 via-transparent to-black/35" />

        {/* Perimeter Saddle-Stitch Contour SVG */}
        <svg
          viewBox="0 0 80 52"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="clasp-thread-grad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#966c42" />
              <stop offset="35%" stopColor="#d8b788" />
              <stop offset="70%" stopColor="#ebd3a8" />
              <stop offset="100%" stopColor="#80562e" />
            </linearGradient>

            {/* Subtle leather edge burnish crease */}
            <linearGradient id="edge-crease" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Pressed crease line along the tongue edge */}
          <path
            d="M 80 2 L 26 2 A 24 24 0 0 0 26 50 L 80 50"
            fill="none"
            stroke="url(#edge-crease)"
            strokeWidth="1.2"
          />

          {/* Needle puncture depressions along the curve */}
          <path
            d="M 80 5 L 26 5 A 21 21 0 0 0 26 47 L 80 47"
            fill="none"
            stroke="#150804"
            strokeWidth="3.2"
            strokeDasharray="5 4"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Tactile gold thread saddle-stitches */}
          <path
            d="M 80 5 L 26 5 A 21 21 0 0 0 26 47 L 80 47"
            fill="none"
            stroke="url(#clasp-thread-grad)"
            strokeWidth="2"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />
        </svg>

        {/* 3D Button centered on the rounded tongue of the clasp */}
        <div className="absolute top-1/2 left-2 -translate-y-1/2 sm:left-2.5">
          <div className="relative h-8 w-8 select-none sm:h-8.5 sm:w-8.5 md:h-9 md:w-9">
            <Image
              src="/images/leather-button.png"
              alt="3D leather button"
              fill
              sizes="(max-width: 640px) 32px, 36px"
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Handcrafted leather aesthetics:
 * - Left side: Solid saddle-leather spine (jilid buku) with real textured leather grain
 *   and continuous vertical saddle-stitching.
 * - Right side: Refined leather strap / clasp tongue with real leather texture, perimeter stitching,
 *   and the 3D terracotta button, positioned level with the header area.
 */
export function LeatherFlanks() {
  // Temporarily hidden per user request
  return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 hidden overflow-hidden md:block"
    >
      {/* Left Leather Spine (Jilid Buku) with authentic leather grain texture */}
      <div
        className="absolute top-0 bottom-0 left-0 w-12 bg-[#381e11] shadow-[inset_-4px_0_12px_rgba(0,0,0,0.7),2px_0_8px_rgba(0,0,0,0.25)] sm:w-14 md:w-16 lg:w-18"
        style={{
          backgroundImage: "url('/images/leather-texture.png')",
          backgroundRepeat: "repeat",
        }}
      >
        {/* Subtle shadow vignette on the inner edge of the spine */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/35" />

        {/* Realistic Yellow Saddle-Stitching with comfortable leather margins */}
        <RealisticStitch side="left" />
      </div>

      {/* Right Refined Leather Strap / Clasp Tongue with 3D Button */}
      <LeatherClasp />
    </div>
  );
}
