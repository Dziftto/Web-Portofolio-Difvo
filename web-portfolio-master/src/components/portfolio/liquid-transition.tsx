"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

interface LiquidTransitionContextType {
  navigateWithLiquid: (href: string, event?: React.MouseEvent) => void;
}

const LiquidTransitionContext = createContext<LiquidTransitionContextType>({
  navigateWithLiquid: () => {},
});

export const useLiquidTransition = () => useContext(LiquidTransitionContext);

const ROUTES_TO_PREFETCH = ["/", "/projects", "/services", "/experience"];

export function LiquidTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [transitionState, setTransitionState] = useState<{
    active: boolean;
    x: number;
    y: number;
    stage: "expanding" | "wiping" | "idle";
  }>({
    active: false,
    x: 0,
    y: 0,
    stage: "idle",
  });

  // Prefetch all application routes on mount for instant zero-lag loading
  useEffect(() => {
    ROUTES_TO_PREFETCH.forEach((route) => {
      try {
        router.prefetch(route);
      } catch {
        // Ignore prefetch errors
      }
    });
  }, [router]);

  const navigateWithLiquid = useCallback(
    (href: string, event?: React.MouseEvent) => {
      if (href === pathname) return;

      let x = typeof window !== "undefined" ? window.innerWidth / 2 : 0;
      let y = typeof window !== "undefined" ? window.innerHeight / 2 : 0;

      if (event) {
        x = event.clientX;
        y = event.clientY;
      }

      // Immediately initiate navigation in parallel
      router.push(href);

      // Start the liquid expanding animation from click origin
      setTransitionState({
        active: true,
        x,
        y,
        stage: "expanding",
      });
    },
    [pathname, router]
  );

  // Handle stage progression: expanding (450ms) -> wiping down (600ms) -> idle
  useEffect(() => {
    if (transitionState.stage === "expanding") {
      const timer = setTimeout(() => {
        setTransitionState((prev) => ({ ...prev, stage: "wiping" }));
      }, 450);
      return () => clearTimeout(timer);
    }

    if (transitionState.stage === "wiping") {
      const timer = setTimeout(() => {
        setTransitionState({
          active: false,
          x: 0,
          y: 0,
          stage: "idle",
        });
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [transitionState.stage]);

  return (
    <LiquidTransitionContext.Provider value={{ navigateWithLiquid }}>
      {children}

      <AnimatePresence>
        {transitionState.active && (
          <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            {/* White/Dark liquid expanding bubble from button click origin */}
            {transitionState.stage === "expanding" && (
              <motion.div
                initial={{
                  clipPath: `circle(0px at ${transitionState.x}px ${transitionState.y}px)`,
                  opacity: 0.9,
                }}
                animate={{
                  clipPath: `circle(160vmax at ${transitionState.x}px ${transitionState.y}px)`,
                  opacity: 1,
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.25, 1, 0.5, 1],
                }}
                className="absolute inset-0 bg-white dark:bg-zinc-900"
              />
            )}

            {/* Smoothly wiping down to reveal the target page */}
            {transitionState.stage === "wiping" && (
              <motion.div
                initial={{ y: "0%", opacity: 1 }}
                animate={{ y: "100%", opacity: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="absolute inset-0 bg-white dark:bg-zinc-900"
              />
            )}
          </div>
        )}
      </AnimatePresence>
    </LiquidTransitionContext.Provider>
  );
}
