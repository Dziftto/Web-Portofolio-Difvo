"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import type { ProjectDetail } from "@/features/project-details/types/ProjectDetail";

export function ProjectDetailKeyboardShortcuts({
  basePath,
  previous,
  next,
}: {
  basePath: string;
  previous: ProjectDetail | null;
  next: ProjectDetail | null;
}) {
  const router = useRouter();

  const navigate = (ProjectDetail: ProjectDetail | null) => {
    if (ProjectDetail) {
      router.push(`${basePath}/${ProjectDetail.slug}`);
    }
  };

  useEffect(() => {
    const abortController = new AbortController();
    const { signal } = abortController;

    document.addEventListener(
      "keydown",
      (e: KeyboardEvent) => {
        if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
          if (
            (e.target instanceof HTMLElement && e.target.isContentEditable) ||
            e.target instanceof HTMLInputElement ||
            e.target instanceof HTMLTextAreaElement ||
            e.target instanceof HTMLSelectElement
          ) {
            return;
          }

          e.preventDefault();

          if (e.key === "ArrowRight") {
            navigate(next);
          } else {
            navigate(previous);
          }
        }
      },
      { signal }
    );

    return () => abortController.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
