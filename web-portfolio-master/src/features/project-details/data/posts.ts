import fs from "fs";
import matter from "gray-matter";
import path from "path";

import type {
  ProjectDetail,
  ProjectDetailMetadata,
} from "@/features/project-details/types/ProjectDetail";

function parseFrontmatter(fileContent: string) {
  const file = matter(fileContent);

  return {
    metadata: file.data as ProjectDetailMetadata,
    content: file.content,
  };
}

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string) {
  const rawContent = fs.readFileSync(filePath, "utf-8");
  return parseFrontmatter(rawContent);
}

function getMDXData(dir: string) {
  const mdxFiles = getMDXFiles(dir);

  return mdxFiles.map<ProjectDetail>((file) => {
    const { metadata, content } = readMDXFile(path.join(dir, file));

    const slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getAllProjectDetails() {
  return getMDXData(
    path.join(process.cwd(), "src/features/project-details/content")
  ).sort((a, b) => {
    if (a.metadata.pinned && !b.metadata.pinned) return -1;
    if (!a.metadata.pinned && b.metadata.pinned) return 1;

    return (
      new Date(b.metadata.createdAt).getTime() -
      new Date(a.metadata.createdAt).getTime()
    );
  });
}

export function getProjectDetailBySlug(slug: string) {
  return getAllProjectDetails().find(
    (ProjectDetail) => ProjectDetail.slug === slug
  );
}

export function getProjectDetailsByCategory(category: string) {
  return getAllProjectDetails().filter(
    (ProjectDetail) => ProjectDetail.metadata?.category === category
  );
}

export function findNeighbour(ProjectDetails: ProjectDetail[], slug: string) {
  const len = ProjectDetails.length;

  for (let i = 0; i < len; ++i) {
    if (ProjectDetails[i].slug === slug) {
      return {
        previous: i > 0 ? ProjectDetails[i - 1] : null,
        next: i < len - 1 ? ProjectDetails[i + 1] : null,
      };
    }
  }

  return { previous: null, next: null };
}
