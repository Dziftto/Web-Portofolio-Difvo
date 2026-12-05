import React from "react";

import { DifvoLogo } from "@/components/difvo-logo";
import { cn } from "@/lib/utils";

interface HexagonLogoProps {
  className?: string;
  size?: number;
}

export function HexagonLogo({ className, size = 28 }: HexagonLogoProps) {
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full border border-zinc-200/80 bg-zinc-950 text-white shadow-md transition-all duration-300 select-none hover:scale-105 dark:border-white/20 dark:bg-white dark:text-zinc-950",
        className
      )}
      style={{ width: size, height: size }}
    >
      <DifvoLogo
        style={{
          width: Math.round(size * 0.56),
          height: Math.round(size * 0.56),
        }}
      />
    </div>
  );
}
