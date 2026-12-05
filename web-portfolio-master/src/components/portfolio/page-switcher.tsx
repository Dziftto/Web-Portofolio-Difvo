"use client";

import React, { useEffect, useState } from "react";
import { SegmentedControl } from "rsuite";

import { type TabId, useTab } from "@/components/portfolio/tab-provider";

const DESKTOP_DATA: { label: string; value: TabId }[] = [
  { label: "profile", value: "profile" },
  { label: "work", value: "work" },
  { label: "writing", value: "writing" },
  { label: "miscellaneous", value: "misc" },
];

const MOBILE_DATA: { label: string; value: TabId }[] = [
  { label: "profile", value: "profile" },
  { label: "work", value: "work" },
  { label: "writing", value: "writing" },
  { label: "misc", value: "misc" },
];

// RSuite's SegmentedControl is driven by CSS custom properties, so we remap its
// design tokens onto the site's zinc palette instead of fighting the default
// styles with higher-specificity selectors. Text is exposed as a CSS variable
// for the label colour because it changes with the active state.
const STYLES = `
.page-switcher .rs-segmented-control {
  --rs-segmented-control-height-sm: 28px;
  --rs-segmented-control-border-radius: 9999px;
  --rs-segmented-control-pill-indicator-border-radius: 9999px;
  --rs-segmented-control-padding: 2px;
  --rs-segmented-control-spacing: 0px;
  --rs-segmented-control-item-padding-x: 6px;
  --rs-segmented-control-item-padding-x-sm: 6px;
  --rs-segmented-control-border-color: rgba(229, 231, 235, 0.8);
  --rs-segmented-control-bg: rgba(255, 255, 255, 0.7);
  --rs-segmented-control-item-color: #6b7280;
  --rs-segmented-control-item-active-color: #ffffff;
  --rs-segmented-control-pill-indicator-bg: #18181b;
  --rs-segmented-control-pill-indicator-shadow: none;
  --rs-segmented-control-indicator-shadow: none;
}
.page-switcher .rs-segmented-control .rs-segmented-control-item {
  padding-inline: 6px;
}
.page-switcher .rs-segmented-control .rs-segmented-control-label {
  font-size: 0.72rem;
  font-weight: 500;
  line-height: 1rem;
  letter-spacing: normal;
  padding: 0 1px;
}
@media (min-width: 640px) {
  .page-switcher .rs-segmented-control {
    --rs-segmented-control-height-sm: 28px;
    --rs-segmented-control-item-padding-x: 8px;
    --rs-segmented-control-item-padding-x-sm: 8px;
  }
  .page-switcher .rs-segmented-control .rs-segmented-control-item {
    padding-inline: 8px;
  }
  .page-switcher .rs-segmented-control .rs-segmented-control-label {
    font-size: 0.75rem;
    padding: 0 2px;
  }
}
.dark .page-switcher .rs-segmented-control {
  --rs-segmented-control-border-color: #27272a;
  --rs-segmented-control-bg: rgba(24, 24, 27, 0.7);
  --rs-segmented-control-item-color: #a1a1aa;
  --rs-segmented-control-item-active-color: #1b1612;
  --rs-segmented-control-pill-indicator-bg: #ffffff;
}
`;

export function PageSwitcher() {
  const { activeTab, setActiveTab } = useTab();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 640);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="page-switcher">
      <style>{STYLES}</style>
      <SegmentedControl
        size="sm"
        value={activeTab}
        onChange={(value) => setActiveTab(value as TabId)}
        data={isMobile ? MOBILE_DATA : DESKTOP_DATA}
      />
    </div>
  );
}
