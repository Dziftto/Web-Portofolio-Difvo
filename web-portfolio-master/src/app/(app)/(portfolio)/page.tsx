"use client";

import React, { useLayoutEffect } from "react";

import { MinimalHero } from "@/components/portfolio/minimal-hero";
import { MinimalMisc } from "@/components/portfolio/minimal-misc";
import { MinimalWork } from "@/components/portfolio/minimal-work";
import { MinimalWriting } from "@/components/portfolio/minimal-writing";
import { type TabId, useTab } from "@/components/portfolio/tab-provider";

function ProfileContent() {
  return (
    <div className="mx-auto w-full max-w-[680px] px-4 pt-12 pb-12 sm:px-6 sm:pt-16 sm:pb-16 md:pt-20">
      <section id="about" className="w-full">
        <MinimalHero />
      </section>
    </div>
  );
}

function WorkContent() {
  return <MinimalWork />;
}

function MiscContent() {
  return (
    <div className="mx-auto w-full max-w-[680px] px-4 pt-6 sm:px-6 sm:pt-8">
      <section className="pb-4 sm:pb-6">
        <MinimalMisc />
      </section>
    </div>
  );
}

function WritingContent() {
  return (
    <div className="mx-auto flex w-full max-w-[680px] flex-col px-4 pt-8 sm:px-6 sm:pt-10">
      <section className="pb-4 sm:pb-6">
        <MinimalWriting />
      </section>
    </div>
  );
}

function TabScrollRestorer({ tab }: { tab: TabId }) {
  const { restoreTabScroll } = useTab();

  useLayoutEffect(() => {
    restoreTabScroll(tab);
  }, [tab, restoreTabScroll]);

  return null;
}

export default function HomePage() {
  const { activeTab } = useTab();

  useLayoutEffect(() => {
    if (
      typeof window !== "undefined" &&
      "scrollRestoration" in window.history
    ) {
      // Let the tab scroll memory decide where to land, not the browser.
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <div className="w-full overflow-x-clip">
      <div key={activeTab}>
        <TabScrollRestorer tab={activeTab} />
        {activeTab === "profile" ? (
          <ProfileContent />
        ) : activeTab === "work" ? (
          <WorkContent />
        ) : activeTab === "writing" ? (
          <WritingContent />
        ) : (
          <MiscContent />
        )}
      </div>
    </div>
  );
}
