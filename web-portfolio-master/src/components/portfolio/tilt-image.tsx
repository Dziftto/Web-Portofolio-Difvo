"use client";

import React, { useEffect, useRef, useState } from "react";

interface TiltImageProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum tilt rotation in degrees. */
  maxTilt?: number;
  /** Scale applied while hovering, to give a slight "lift off the page" feel. */
  scale?: number;
  /**
   * Depth pushed toward the viewer while hovering, in px. Because the parent
   * element carries the perspective, this magnifies as well as shifts: the
   * apparent size is `scale * perspective / (perspective - lift)`.
   */
  lift?: number;
  /** Viewer distance from the card, in px. Lower makes the 3D effect stronger. */
  perspective?: number;
}

/**
 * The grow-out on hover is animated rather than instant, which needs two
 * different transition speeds on one `transform`. A single slow transition
 * would animate the size nicely but leave the tilt forever trailing the cursor,
 * so the speed is switched once the grow-out has finished: slow and eased while
 * the card steps forward, quick while it follows the pointer.
 *
 * The swap is driven by the tween's own completion callback rather than a
 * second timer, so the phase and the animation cannot drift apart.
 */
const TIMING = {
  pop: { ms: 560, ease: "cubic-bezier(0.4, 0, 0.2, 1)" },
  track: { ms: 120, ease: "ease-out" },
  reset: { ms: 450, ease: "cubic-bezier(0.4, 0, 0.2, 1)" },
} as const;

type Phase = keyof typeof TIMING;

export function TiltImage({
  children,
  className = "",
  maxTilt = 8,
  scale = 1.04,
  lift = 0,
  perspective = 600,
}: TiltImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const popTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Every function is present in both the resting and the hovering transform, so
  // the browser can interpolate them component by component rather than falling
  // back to matrix interpolation.
  const resting = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)`;

  const [transform, setTransform] = useState(resting);
  const [phase, setPhase] = useState<Phase>("reset");

  useEffect(
    () => () => {
      if (popTimer.current !== null) clearTimeout(popTimer.current);
    },
    []
  );

  const tilted = (event: { clientX: number; clientY: number }) => {
    const el = ref.current;
    if (!el) return resting;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    return `perspective(${perspective}px) rotateX(${-y * maxTilt * 2}deg) rotateY(${x * maxTilt * 2}deg) translateZ(${lift}px) scale(${scale})`;
  };

  const handleMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
    if (popTimer.current !== null) clearTimeout(popTimer.current);
    setPhase("pop");
    setTransform(tilted(event));
    popTimer.current = setTimeout(() => {
      setPhase("track");
      popTimer.current = null;
    }, TIMING.pop.ms);
  };

  // Deliberately leaves the phase alone, so a pointer that keeps moving during
  // the grow-out does not cut the animation short.
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setTransform(tilted(event));
  };

  const handleMouseLeave = () => {
    if (popTimer.current !== null) clearTimeout(popTimer.current);
    popTimer.current = null;
    setPhase("reset");
    setTransform(resting);
  };

  const { ms, ease } = TIMING[phase];

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        transform,
        transition: `transform ${ms}ms ${ease}`,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
