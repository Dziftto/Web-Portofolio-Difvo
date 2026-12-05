import dynamic from "next/dynamic";

import { AmbientGlow } from "@/components/portfolio/ambient-glow";
import { LeatherFlanks } from "@/components/portfolio/leather-flanks";

const ScrollTop = dynamic(() =>
  import("@/components/scroll-top").then((mod) => mod.ScrollTop)
);

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between bg-[#f3ead8] grain text-gray-900 transition-colors duration-300 selection:bg-gray-900 selection:text-white dark:bg-[#1b1612] dark:text-zinc-100 dark:selection:bg-white dark:selection:text-zinc-900">
      <AmbientGlow />
      <LeatherFlanks />
      {children}
      <ScrollTop />
    </div>
  );
}
