import { notFound } from "next/navigation";

import { getAllProjectDetails as getAllProjects } from "@/features/project-details/data/posts";
import { getLLMText } from "@/features/project-details/lib/get-llm-text";

export async function generateStaticParams() {
  const projects = getAllProjects();

  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const allProjects = getAllProjects();
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return new Response(await getLLMText(project), {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
