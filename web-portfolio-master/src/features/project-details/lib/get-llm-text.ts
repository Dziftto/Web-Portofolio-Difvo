import dayjs from "dayjs";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";

import type { ProjectDetail } from "@/features/project-details/types/ProjectDetail";
import { remarkComponent } from "@/lib/remark-component";

const processor = remark().use(remarkMdx).use(remarkComponent).use(remarkGfm);

export async function getLLMText(ProjectDetail: ProjectDetail) {
  const processed = await processor.process({
    value: ProjectDetail.content,
  });

  return `# ${ProjectDetail.metadata.title}

${ProjectDetail.metadata.description}

${processed.value}

Last updated on ${dayjs(ProjectDetail.metadata.updatedAt).format("MMMM D, YYYY")}`;
}
