import { SITE_INFO } from "@/config/site";
import { getAllProjectDetails } from "@/features/project-details/data/posts";
import type { ProjectDetail } from "@/features/project-details/types/ProjectDetail";

const allProjectDetails = getAllProjectDetails();

const content = `# ${SITE_INFO.name} (${SITE_INFO.url})

> Personal portfolio showcasing my work in UI/UX Design and Front-End Web Development.

- [About](${SITE_INFO.url}/about.md): A quick intro to me, my tech stack, and how to connect.
- [Experience](${SITE_INFO.url}/experience.md): Organizational experience and leadership roles.
- [Projects](${SITE_INFO.url}/projects.md): Selected UI/UX and web development projects from my CV.

## Project Details

${allProjectDetails.map((item: ProjectDetail) => `- [${item.metadata.title}](${SITE_INFO.url}/projects/${item.slug}.mdx): ${item.metadata.description}`).join("\n")}
`;

export const dynamic = "force-static";

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
