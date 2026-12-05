import dayjs from "dayjs";
import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";
import { getAllProjectDetails } from "@/features/project-details/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjectDetails().map((project) => ({
    url: `${SITE_INFO.url}/projects/${project.slug}`,
    lastModified: dayjs(project.metadata.updatedAt).toISOString(),
  }));

  const routes = ["", "/projects"].map((route) => ({
    url: `${SITE_INFO.url}${route}`,
    lastModified: dayjs().toISOString(),
  }));

  return [...routes, ...projects];
}
