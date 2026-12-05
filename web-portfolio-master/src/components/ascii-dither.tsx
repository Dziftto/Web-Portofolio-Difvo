"use client";

import { useTheme } from "next-themes";
import React, { useEffect, useRef } from "react";

// Monospace ASCII character ramp ordered from densest to sparse/empty
const ASCII_RAMP = "@%#*+=-;:. ";

// Bayer 4x4 matrix for retro ordered dithering cross-hatch transitions
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function AsciiDither() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 480;
    let height = 480;
    const startTime = performance.now();
    let lastDrawTime = 0;

    // Check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fixed monospace character grid metrics
    const fontSize = 12;
    const cellW = 7.5;
    const cellH = 13.5;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.floor(rect.width) || 480;
      height = Math.floor(rect.height) || 480;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const render = (time: number) => {
      // Throttle rendering to ~24fps for classic terminal cadence and near-zero CPU usage
      if (!prefersReducedMotion && time - lastDrawTime < 40) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      lastDrawTime = time;

      ctx.clearRect(0, 0, width, height);

      // Robust dark mode detection: handles SSR hydration & active dark class on <html>
      const isDark =
        resolvedTheme === "dark" ||
        (typeof document !== "undefined" &&
          document.documentElement.classList.contains("dark"));

      // Base fill color: bright white in dark mode, near-black in light mode
      // Container opacity handles the smooth ambient blend
      ctx.fillStyle = isDark ? "#ffffff" : "#09090b";
      ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`;
      ctx.textBaseline = "top";

      const cols = Math.ceil(width / cellW);
      const rows = Math.ceil(height / cellH);
      const t = prefersReducedMotion ? 0 : (time - startTime) * 0.001;

      // Render ASCII grid
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          // Normalized coordinates from bottom-right (0 at corner, 1 at opposing edge)
          const normX = (cols - 1 - c) / cols;
          const normY = (rows - 1 - r) / rows;
          const dist = Math.sqrt(normX * normX + normY * normY);

          // Flowing diagonal waves radiating from the bottom-right corner
          const diagPos = (normX + normY) * 6.5;
          const wave1 = Math.sin(diagPos - t * 0.8) * 0.5 + 0.5;
          const wave2 =
            Math.cos((normX * 1.8 - normY * 0.9) * 5.0 + t * 0.5) * 0.5 + 0.5;
          const combinedWave = wave1 * 0.65 + wave2 * 0.35;

          // Radial falloff from bottom-right corner
          const falloff = Math.max(0, 1 - Math.pow(dist, 1.2));

          // Base field intensity
          let intensity = falloff * 0.7 + combinedWave * falloff * 0.55;

          // Bayer 4x4 matrix dithering offset to create textured dithering bands
          const dither = (BAYER_4X4[r % 4][c % 4] / 16 - 0.5) * 0.14;
          intensity = Math.max(0, Math.min(1, intensity + dither));

          // Map intensity to ASCII character ramp: high intensity -> dense ('@'), low -> empty (' ')
          const rampIndex = Math.floor(
            (1 - intensity) * (ASCII_RAMP.length - 1)
          );
          const char = ASCII_RAMP[rampIndex];

          // Skip whitespace to save canvas fillText draw operations
          if (char !== " ") {
            ctx.fillText(char, c * cellW, r * cellH);
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    resize();
    animationFrameId = requestAnimationFrame(render);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [resolvedTheme]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed right-0 bottom-0 z-0 hidden opacity-20 select-none sm:block dark:opacity-25"
      style={{
        width: "min(520px, 45vw)",
        height: "min(520px, 45vh)",
        minWidth: "320px",
        minHeight: "320px",
        maskImage:
          "radial-gradient(ellipse at bottom right, rgba(0, 0, 0, 1) 15%, rgba(0, 0, 0, 0.7) 45%, rgba(0, 0, 0, 0.2) 70%, transparent 85%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at bottom right, rgba(0, 0, 0, 1) 15%, rgba(0, 0, 0, 0.7) 45%, rgba(0, 0, 0, 0.2) 70%, transparent 85%)",
      }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
