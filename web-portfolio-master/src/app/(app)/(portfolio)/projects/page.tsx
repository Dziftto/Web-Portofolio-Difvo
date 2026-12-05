"use client";

import { ProjectsGridSection } from "@/components/portfolio/projects-grid-section";
import { openContactModal } from "@/lib/portfolio-events";

export default function ProjectsPage() {
  return (
    <div className="pt-20">
      <ProjectsGridSection onOpenContact={openContactModal} />
    </div>
  );
}
