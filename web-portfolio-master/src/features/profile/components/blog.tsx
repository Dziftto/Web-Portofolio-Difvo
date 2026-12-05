import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/button";
import { ProjectDetailItem } from "@/features/project-details/components/project-detail-item";
import { getAllProjectDetails } from "@/features/project-details/data/posts";
import type { ProjectDetail } from "@/features/project-details/types/ProjectDetail";

import { Panel, PanelHeader, PanelTitle } from "./panel";

export function Blog() {
  const allProjectDetails = getAllProjectDetails();

  return (
    <Panel id="blog">
      <PanelHeader>
        <PanelTitle>Blog</PanelTitle>
      </PanelHeader>

      <div className="relative py-4">
        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
          <div className="border-r border-edge"></div>
          <div className="border-l border-edge"></div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {allProjectDetails.slice(0, 4).map((post: ProjectDetail) => (
            <ProjectDetailItem key={post.slug} project={post} />
          ))}
        </div>
      </div>

      <div className="screen-line-before flex justify-center py-2">
        <Button variant="default" asChild>
          <Link href="/blog">
            All Posts
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
    </Panel>
  );
}
