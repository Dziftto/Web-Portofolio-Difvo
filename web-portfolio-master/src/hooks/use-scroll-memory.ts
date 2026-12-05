"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { scrollToInstant } from "./use-lenis";

const STORAGE_KEY = "portfolio_tab_scroll";

function getInitialPositions<T extends string>(
  initialKey: T
): Record<string, number> {
  if (typeof window === "undefined") return { [initialKey]: 0 };
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return { [initialKey]: 0 };
}

function persistPositions(pos: Record<string, number>) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pos));
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Tab state that remembers how far the user had scrolled in each tab, so
 * switching away and back resumes where they left off.
 *
 * Restoring happens when the incoming tab actually mounts into the DOM,
 * rather than synchronously inside TabProvider before the animation completes.
 */
export function useTabScrollMemory<T extends string>(initialKey: T) {
  const [activeKey, setActiveKey] = useState<T>(initialKey);
  const positions = useRef<Record<string, number>>(
    getInitialPositions(initialKey)
  );
  const activeKeyRef = useRef<T>(initialKey);
  const isTransitioningRef = useRef(false);

  // Continuously record active tab scroll position on user scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!isTransitioningRef.current) {
        positions.current[activeKeyRef.current] = window.scrollY;
        persistPositions(positions.current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchTo = useCallback((key: T) => {
    if (key === activeKeyRef.current) return;

    // Snapshot current tab scroll before starting transition
    positions.current[activeKeyRef.current] = window.scrollY;
    persistPositions(positions.current);
    isTransitioningRef.current = true;
    activeKeyRef.current = key;
    setActiveKey(key);
  }, []);

  const restoreTabScroll = useCallback((key: T) => {
    const target = positions.current[key] ?? 0;
    scrollToInstant(target);

    // Re-verify on next animation frame once layout has fully settled
    requestAnimationFrame(() => {
      scrollToInstant(target);
      setTimeout(() => {
        isTransitioningRef.current = false;
      }, 60);
    });
  }, []);

  const resetTabScroll = useCallback((key: T) => {
    positions.current[key] = 0;
    persistPositions(positions.current);
    if (key === activeKeyRef.current) {
      scrollToInstant(0);
    }
  }, []);

  return { activeKey, switchTo, restoreTabScroll, resetTabScroll };
}
