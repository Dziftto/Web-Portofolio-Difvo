export type OpenSourceContribution = {
  id: string;
  platform: "gitlab" | "goodeworkers";
  logoUrl?: string;
  projectName: string;
  projectUrl?: string;
  publisherName: string;
  prTitle: string;
  prUrl: string;
  version?: string;
  versionUrl?: string;
  description: string;
};

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [];
