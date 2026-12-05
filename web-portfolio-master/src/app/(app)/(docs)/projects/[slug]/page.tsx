import dayjs from "dayjs";
import { getTableOfContents } from "fumadocs-core/content/toc";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Article as PageSchema, WithContext } from "schema-dts";

import { InlineTOC } from "@/components/inline-toc";
import { MDX } from "@/components/mdx";
import { Button } from "@/components/ui/button";
import { Prose } from "@/components/ui/typography";
import { SITE_INFO } from "@/config/site";
import { USER } from "@/features/profile/data/user";
import { ProjectDetailKeyboardShortcuts as ProjectKeyboardShortcuts } from "@/features/project-details/components/project-detail-keyboard-shortcuts";
import { LLMCopyButtonWithViewOptions } from "@/features/project-details/components/project-detail-page-actions";
import { ProjectDetailShareMenu as ProjectShareMenu } from "@/features/project-details/components/project-detail-share-menu";
import {
  findNeighbour,
  getAllProjectDetails as getAllProjects,
  getProjectDetailBySlug as getProjectBySlug,
} from "@/features/project-details/data/posts";
import type { ProjectDetail as Project } from "@/features/project-details/types/ProjectDetail";
import { cn } from "@/lib/utils";

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const project = getProjectBySlug(slug);

  if (!project) {
    return notFound();
  }

  const { title, description, image, createdAt, updatedAt } = project.metadata;

  const projectUrl = getProjectUrl(project);
  const ogImage = image || `/og/simple?title=${encodeURIComponent(title)}`;

  return {
    title,
    description,
    alternates: {
      canonical: projectUrl,
    },
    openGraph: {
      url: projectUrl,
      type: "article",
      publishedTime: dayjs(createdAt).toISOString(),
      modifiedTime: dayjs(updatedAt).toISOString(),
      images: {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage],
    },
  };
}

function getPageJsonLd(project: Project): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.metadata.title,
    description: project.metadata.description,
    image:
      project.metadata.image ||
      `/og/simple?title=${encodeURIComponent(project.metadata.title)}`,
    url: `${SITE_INFO.url}${getProjectUrl(project)}`,
    datePublished: dayjs(project.metadata.createdAt).toISOString(),
    dateModified: dayjs(project.metadata.updatedAt).toISOString(),
    author: {
      "@type": "Person",
      name: USER.displayName,
      identifier: USER.username,
      image: USER.avatar,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const slug = (await params).slug;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const toc = getTableOfContents(project.content);

  const allProjects = getAllProjects();
  const { previous, next } = findNeighbour(allProjects, slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd(project)).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <ProjectKeyboardShortcuts
        basePath="/projects"
        previous={previous}
        next={next}
      />

      <div className="flex items-center justify-between p-2 pl-4">
        <Button
          className="h-7 gap-2 rounded-lg px-0 font-mono text-muted-foreground"
          variant="link"
          asChild
        >
          <Link href="/projects">
            <ArrowLeftIcon />
            Projects
          </Link>
        </Button>

        <div className="flex items-center gap-2">
          <LLMCopyButtonWithViewOptions
            markdownUrl={`${getProjectUrl(project)}.mdx`}
            isComponent={project.metadata.category === "components"}
          />

          <ProjectShareMenu url={getProjectUrl(project)} />

          {previous && (
            <Button variant="secondary" size="icon-sm" asChild>
              <Link href={`/projects/${previous.slug}`}>
                <ArrowLeftIcon />
                <span className="sr-only">Previous</span>
              </Link>
            </Button>
          )}

          {next && (
            <Button variant="secondary" size="icon-sm" asChild>
              <Link href={`/projects/${next.slug}`}>
                <span className="sr-only">Next</span>
                <ArrowRightIcon />
              </Link>
            </Button>
          )}
        </div>
      </div>

      <div className="screen-line-before screen-line-after">
        <div
          className={cn(
            "h-8",
            "before:absolute before:-left-[100vw] before:-z-1 before:h-full before:w-[200vw]",
            "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-edge)]/56"
          )}
        />
      </div>

      <Prose className="px-4">
        <h1 className="screen-line-after mb-6 font-semibold">
          {project.metadata.title}
        </h1>

        {project.metadata.image && (
          <div className="mb-8 overflow-hidden rounded-2xl border bg-card shadow-sm ring-1 ring-border">
            <div className="relative aspect-video w-full bg-muted/20">
              <Image
                src={project.metadata.image}
                alt={project.metadata.title}
                fill
                className="object-contain p-8 sm:p-12"
                priority
                unoptimized
              />
            </div>
          </div>
        )}

        <p className="lead mt-6 mb-6">{project.metadata.description}</p>

        <InlineTOC items={toc} />

        <div>
          <MDX code={project.content} />
        </div>
      </Prose>

      <div className="screen-line-before h-4 w-full" />
    </>
  );
}

function getProjectUrl(project: Project) {
  const isComponent = project.metadata.category === "components";
  return isComponent
    ? `/components/${project.slug}`
    : `/projects/${project.slug}`;
}
