import type { Experience } from "../types/experiences";

export const EDUCATION: Experience[] = [
  {
    id: "unesa",
    companyName: "Universitas Negeri Surabaya",
    companyUrl: "https://www.unesa.ac.id/",
    companyLogo: "/images/logo-unesa.png",
    positions: [
      {
        id: "unesa-informatics",
        title: "Bachelor of Informatics Engineering, Faculty of Engineering",
        employmentPeriod: {
          start: "08.2024",
        },
        employmentType: "Undergraduate",
        location: "Surabaya, Indonesia",
        icon: "education",
        description:
          "Undergraduate student in Informatics Engineering at the Faculty of Engineering, Universitas Negeri Surabaya, focusing on UI/UX Design and Front-End Web Development.",
        isExpanded: true,
      },
    ],
  },
];
