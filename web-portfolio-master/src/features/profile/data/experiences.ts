import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "ukm-broadcasting-unesa",
    companyName: "UKM Broadcasting Kampus 5 UNESA",
    positions: [
      {
        id: "ukm-broadcasting-creative-lead",
        title: "Head of Creative Division",
        employmentPeriod: {
          start: "05.2025",
          end: "01.2026",
        },
        employmentType: "Organization",
        icon: "design",
        description: `• Managed content planning, production, and publication for student activity unit (UKM) needs and campus events across official UKM channels.

• Led and coordinated creative division members, and collaboratively delivered creative content workshops with fellow members to strengthen the team's content production capabilities.`,
        skills: [
          "Content Planning",
          "Content Production",
          "Team Leadership",
          "Creative Coordination",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: false,
    theme: true,
  },
];
