import dayjs from "dayjs";

import { SITE_INFO } from "@/config/site";
import { AWARDS } from "@/features/profile/data/awards";
import { CERTIFICATIONS } from "@/features/profile/data/certifications";
import { EDUCATION } from "@/features/profile/data/education";
import { EXPERIENCES } from "@/features/profile/data/experiences";
import { PROJECTS } from "@/features/profile/data/projects";
import { SOCIAL_LINKS } from "@/features/profile/data/social-links";
import { TECH_STACK } from "@/features/profile/data/tech-stack";
import { USER } from "@/features/profile/data/user";
import { getAllProjectDetails } from "@/features/project-details/data/posts";
import { getLLMText } from "@/features/project-details/lib/get-llm-text";
import type { ProjectDetail } from "@/features/project-details/types/ProjectDetail";

const allProjectDetails = getAllProjectDetails();

const aboutText = `## About

${USER.about.trim()}

### Personal Information

- First Name: ${USER.firstName}
- Last Name: ${USER.lastName}
- Display Name: ${USER.displayName}
- Location: ${USER.address}
- Website: ${USER.website}

### Social Links

${SOCIAL_LINKS.map((item) => `- [${item.title}](${item.href})`).join("\n")}

### Tech Stack

${TECH_STACK.map((item) => `- [${item.title}](${item.href})`).join("\n")}\n`;

const educationText = `## Education

${EDUCATION.map((item) =>
  item.positions
    .map(
      (position) =>
        `### ${position.title} | ${item.companyName}\n\nDuration: ${position.employmentPeriod.start} - ${position.employmentPeriod.end || "Present"}\n\n${position.description?.trim() ?? ""}`
    )
    .join("\n\n")
).join("\n\n")}
`;

const experienceText = `## Experience

${EXPERIENCES.map((item) =>
  item.positions
    .map((position) => {
      const skills = position.skills?.map((skill) => skill).join(", ") || "N/A";
      return `### ${position.title} | ${item.companyName}\n\nDuration: ${position.employmentPeriod.start} - ${position.employmentPeriod.end || "Present"}\n\nSkills: ${skills}\n\n${position.description?.trim()}`;
    })
    .join("\n\n")
).join("\n\n")}
`;

const projectsText = `## Projects

${PROJECTS.map((item) => {
  const skills = `\n\nSkills: ${item.skills.join(", ")}`;
  const description = item.description ? `\n\n${item.description.trim()}` : "";
  return `### ${item.title}\n\nProject URL: ${item.link}${skills}${description}`;
}).join("\n\n")}
`;

const awardsText =
  AWARDS.length > 0
    ? `## Awards\n\n${AWARDS.map((item) => `### ${item.prize} | ${item.title}\n\n${item.description}`).join("\n\n")}\n`
    : "";

const certificationsText =
  CERTIFICATIONS.length > 0
    ? `## Certifications\n\n${CERTIFICATIONS.map((item) => `- [${item.title}](${item.credentialURL})`).join("\n")}\n`
    : "";

async function getBlogContent() {
  const text = await Promise.all(
    allProjectDetails.map(
      async (item: ProjectDetail) =>
        `---\ntitle: "${item.metadata.title}"\ndescription: "${item.metadata.description}"\nlast_updated: "${dayjs(item.metadata.updatedAt || item.metadata.createdAt).format("MMMM D, YYYY")}"\nsource: "${SITE_INFO.url}/projects/${item.slug}"\n---\n\n${await getLLMText(item)}`
    )
  );
  return text.join("\n\n");
}

async function getContent() {
  return `<SYSTEM>This document contains comprehensive information about ${USER.displayName}'s profile and portfolio, including education, organizational experience, projects, and technical skills in UI/UX Design and Front-End Web Development.</SYSTEM>

# ${SITE_INFO.name} (${SITE_INFO.url})

> Personal portfolio showcasing my work in UI/UX Design and Front-End Web Development.

${aboutText}
${educationText}
${experienceText}
${projectsText}
${awardsText}
${certificationsText}
## Project Case Studies

${await getBlogContent()}`;
}

export const dynamic = "force-static";

export async function GET() {
  return new Response(await getContent(), {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
