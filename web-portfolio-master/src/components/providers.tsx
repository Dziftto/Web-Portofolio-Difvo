"use client";

import { AppProgressProvider } from "@bprogress/next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Provider as JotaiProvider } from "jotai";
import { ThemeProvider } from "next-themes";

import { useLenis } from "@/hooks/use-lenis";

import { Toaster } from "./ui/sonner";

function LenisProvider({ children }: { children: React.ReactNode }) {
  useLenis();
  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <JotaiProvider>
      <ThemeProvider
        enableSystem={false}
        disableTransitionOnChange
        enableColorScheme
        storageKey="theme"
        defaultTheme="light"
        attribute="class"
      >
        <AppProgressProvider
          color="var(--foreground)"
          height="5px"
          delay={500}
          options={{ showSpinner: false }}
        >
          <LenisProvider>{children}</LenisProvider>
        </AppProgressProvider>
        <Toaster position="top-center" />
        <Analytics />
        <SpeedInsights />
      </ThemeProvider>
    </JotaiProvider>
  );
}
