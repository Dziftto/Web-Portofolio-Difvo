import dayjs from "dayjs";

import { SITE_INFO } from "@/config/site";
import { getAllProjectDetails } from "@/features/project-details/data/posts";

export const dynamic = "force-static";

export function GET() {
  const allProjects = getAllProjectDetails();

  const itemsXml = allProjects
    .map(
      (project) =>
        `<item>
          <title>${project.metadata.title}</title>
          <link>${SITE_INFO.url}/projects/${project.slug}</link>
          <description>${project.metadata.description || ""}</description>
          <pubDate>${dayjs(project.metadata.createdAt).toISOString()}</pubDate>
        </item>`
    )
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title>Projects | ${SITE_INFO.name}</title>
      <link>${SITE_INFO.url}</link>
      <description>${SITE_INFO.description}</description>
      ${itemsXml}
    </channel>
  </rss>`;

  return new Response(rssFeed, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
