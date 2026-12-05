import React from "react";

/**
 * AmbientGlow
 * Renders edge-focused ambient glow gradients:
 * - Top edge: Luminous spotlight across both modes (richer terracotta-amber in light mode, golden-amber in night mode).
 * - Bottom-left & Bottom-right: Asymmetrical ambient corner glows for organic depth framing the viewport.
 * Leaves the center content area 100% clean, crisp, and readable.
 */
export function AmbientGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* 
        1. TOP EDGE SPOTLIGHT
        - Night Mode: Luminous warm golden-amber / bronze (#f59e0b / #d97706)
        - Light Mode: Richer, more visible warm terracotta-amber (#ea580c / #d97706)
      */}
      <div className="absolute -top-[160px] left-1/2 h-[450px] w-[950px] max-w-[130vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.28)_0%,rgba(234,88,12,0.16)_45%,transparent_75%)] blur-[75px] transition-all duration-500 dark:bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.26)_0%,rgba(217,119,6,0.14)_45%,transparent_75%)]" />

      {/* 
        2. BOTTOM-LEFT AMBIENT CORNER GLOW (Asymmetrical, slightly wider)
      */}
      <div className="absolute -bottom-[130px] -left-[100px] h-[390px] w-[520px] max-w-[80vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.26)_0%,rgba(234,88,12,0.14)_48%,transparent_78%)] blur-[65px] transition-all duration-500 dark:bg-[radial-gradient(ellipse_at_center,rgba(217,119,6,0.22)_0%,rgba(180,83,9,0.11)_48%,transparent_78%)]" />

      {/* 
        3. BOTTOM-RIGHT AMBIENT CORNER GLOW (Asymmetrical, more compact & offset)
      */}
      <div className="absolute -right-[110px] -bottom-[150px] h-[330px] w-[460px] max-w-[75vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.24)_0%,rgba(217,119,6,0.12)_45%,transparent_75%)] blur-[60px] transition-all duration-500 dark:bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.20)_0%,rgba(180,83,9,0.09)_45%,transparent_75%)]" />
    </div>
  );
}
