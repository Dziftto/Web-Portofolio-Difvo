"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import React, { useCallback, useRef, useState } from "react";

interface PunchMark {
  id: number;
  x: number;
  y: number;
}

export function PunchPhoto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [punches, setPunches] = useState<PunchMark[]>([]);
  const [isPressed, setIsPressed] = useState(false);

  // 3D tilt springs — smooth mouse-follow
  const mouseX = useSpring(0, { stiffness: 160, damping: 22 });
  const mouseY = useSpring(0, { stiffness: 160, damping: 22 });
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now();

    setPunches((prev) => [...prev.slice(-3), { id, x: px, y: py }]);
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 150);

    setTimeout(() => {
      setPunches((prev) => prev.filter((p) => p.id !== id));
    }, 1600);
  }, []);

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Hint label */}
      <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-widest text-zinc-500 uppercase dark:text-zinc-400">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5500] opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF5500]" />
        </span>
        <span>Punch me</span>
      </div>

      {/* 3D perspective wrapper */}
      <div
        ref={containerRef}
        style={{ perspective: "900px" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className="relative cursor-crosshair select-none"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          animate={{ scale: isPressed ? 0.96 : 1 }}
          transition={{ duration: 0.12, ease: "easeOut" }}
          className="relative"
        >
          {/* Photo Frame with Clean Sharp Corner Brackets */}
          <div className="relative h-[290px] w-[230px] overflow-hidden border border-zinc-300 bg-zinc-100 sm:h-[340px] sm:w-[270px] dark:border-zinc-700 dark:bg-zinc-900">
            {/* L-Shaped Corner Brackets */}
            <div className="pointer-events-none absolute top-1.5 left-1.5 z-30 h-3.5 w-3.5 border-t-2 border-l-2 border-[#FF5500]" />
            <div className="pointer-events-none absolute top-1.5 right-1.5 z-30 h-3.5 w-3.5 border-t-2 border-r-2 border-[#FF5500]" />
            <div className="pointer-events-none absolute bottom-1.5 left-1.5 z-30 h-3.5 w-3.5 border-b-2 border-l-2 border-[#FF5500]" />
            <div className="pointer-events-none absolute bottom-1.5 right-1.5 z-30 h-3.5 w-3.5 border-b-2 border-r-2 border-[#FF5500]" />

            {/* Sharp Corner Crosshair + markers */}
            <span className="pointer-events-none absolute top-0.5 left-0.5 z-30 font-mono text-[9px] font-bold text-zinc-400 dark:text-zinc-500">+</span>
            <span className="pointer-events-none absolute top-0.5 right-0.5 z-30 font-mono text-[9px] font-bold text-zinc-400 dark:text-zinc-500">+</span>
            <span className="pointer-events-none absolute bottom-0.5 left-0.5 z-30 font-mono text-[9px] font-bold text-zinc-400 dark:text-zinc-500">+</span>
            <span className="pointer-events-none absolute bottom-0.5 right-0.5 z-30 font-mono text-[9px] font-bold text-[#FF5500]">+</span>

            {/* Profile Photo — sharp and clear */}
            <Image
              src="/me.jpeg"
              alt="Difvo Erza Guritno"
              fill
              priority
              className="object-cover object-top"
              draggable={false}
            />

            {/* Subtle Vignette Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

            {/* Dent Hit Marks */}
            {punches.map((punch) => (
              <CleanDentMark key={punch.id} x={punch.x} y={punch.y} />
            ))}
          </div>

          {/* 3D Depth Shadow */}
          <div
            style={{ transform: "translateZ(-12px)" }}
            className="pointer-events-none absolute inset-0 bg-black/30 blur-[12px]"
          />
        </motion.div>
      </div>
    </div>
  );
}

function CleanDentMark({ x, y }: { x: number; y: number }) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0.9 }}
      animate={{ scale: [0, 1.3, 1], opacity: [0.9, 0.7, 0] }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 20,
        width: 52,
        height: 52,
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(255,85,0,0.5) 0%, rgba(0,0,0,0.4) 50%, transparent 80%)",
        boxShadow: "0 0 0 2px rgba(255,85,0,0.6), inset 0 2px 8px rgba(0,0,0,0.7)",
      }}
    />
  );
}
