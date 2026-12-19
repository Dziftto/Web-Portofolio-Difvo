"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import { useTabScrollMemory } from "@/hooks/use-scroll-memory";

export type TabId = "profile" | "work" | "writing" | "misc";
export type ProfileSection =
  | "about"
  | "work"
  | "projects"
  | "skills"
  | "achievements"
  | "contrib";

interface TabContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  goBack: () => void;
  profileSection: ProfileSection;
  setProfileSection: (section: ProfileSection) => void;
  restoreTabScroll: (tab: TabId) => void;
  resetTabScroll: (tab: TabId) => void;
}

const TabContext = createContext<TabContextValue | null>(null);

const INITIAL_TAB: TabId = "profile";

export function TabProvider({ children }: { children: React.ReactNode }) {
  // Each tab keeps its own scroll offset, so switching back resumes in place.
  const { activeKey, switchTo, restoreTabScroll, resetTabScroll } =
    useTabScrollMemory<TabId>(INITIAL_TAB);
  const [profileSection, setProfileSection] = useState<ProfileSection>("about");
  const [lastMainTab, setLastMainTab] = useState<TabId>("profile");

  const handleSetActiveTab = useCallback(
    (tab: TabId) => {
      if (tab === "profile" || tab === "work") {
        setLastMainTab(tab);
      }
      switchTo(tab);
    },
    [switchTo]
  );

  const goBack = useCallback(() => {
    switchTo(lastMainTab);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [lastMainTab, switchTo]);

  const value = useMemo(
    () => ({
      activeTab: activeKey,
      setActiveTab: handleSetActiveTab,
      goBack,
      profileSection,
      setProfileSection,
      restoreTabScroll,
      resetTabScroll,
    }),
    [
      activeKey,
      handleSetActiveTab,
      goBack,
      profileSection,
      restoreTabScroll,
      resetTabScroll,
    ]
  );

  return <TabContext.Provider value={value}>{children}</TabContext.Provider>;
}

export function useTab() {
  const ctx = useContext(TabContext);
  if (!ctx) {
    throw new Error("useTab must be used within TabProvider");
  }
  return ctx;
}
