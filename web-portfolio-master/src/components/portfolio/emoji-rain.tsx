"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const DROP_COUNT = 60;
const MAX_LIFETIME_MS = 4000;

interface Drop {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  spin: number;
}

function createDrops(): Drop[] {
  return Array.from({ length: DROP_COUNT }, (_, id) => ({
    id,
    left: Math.random() * 100,
    size: 18 + Math.random() * 22,
    // Short stagger keeps the start immediate while every drop still enters from the top.
    delay: Math.random() * 450,
    duration: 2200 + Math.random() * 1200,
    drift: (Math.random() - 0.5) * 120,
    spin: (Math.random() - 0.5) * 720,
  }));
}

/**
 * Full-page falling-emoji shower. Call `start()` from an event handler and
 * render `rain` anywhere; it portals itself to <body>.
 */
export function useEmojiRain(emoji: string) {
  const [shower, setShower] = useState<{ key: number; drops: Drop[] } | null>(
    null
  );
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const start = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.clearTimeout(timerRef.current);
    setShower({ key: Date.now(), drops: createDrops() });
    timerRef.current = window.setTimeout(
      () => setShower(null),
      MAX_LIFETIME_MS
    );
  }, []);

  // Portaled to body: the hero sits inside a transformed GSAP wrapper,
  // which would otherwise trap `position: fixed` inside it.
  const rain = shower
    ? createPortal(
        <div
          key={shower.key}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
        >
          {shower.drops.map((drop) => (
            <span
              key={drop.id}
              className="absolute top-0 select-none"
              style={
                {
                  left: `${drop.left}%`,
                  fontSize: drop.size,
                  animation: `emoji-fall ${drop.duration}ms cubic-bezier(0.3, 0.1, 0.6, 1) ${drop.delay}ms both`,
                  "--emoji-drift": `${drop.drift}px`,
                  "--emoji-spin": `${drop.spin}deg`,
                } as React.CSSProperties
              }
            >
              {emoji}
            </span>
          ))}
        </div>,
        document.body
      )
    : null;

  return { start, rain };
}
