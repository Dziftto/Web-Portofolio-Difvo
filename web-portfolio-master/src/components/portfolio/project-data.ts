import type { ProjectCardData } from "./project-card";

const FIGMA_ROAD_DAMAGE_URL =
  "https://www.figma.com/proto/R1TBzB3lqOBMqJWTz8TYou/TIMTAM?node-id=235-94&starting-point-node-id=235%3A94&t=5zvd8P5UqSGQIZg5-1";

/**
 * Portfolio projects aligned with Difvo Erza Guritno's CV.
 */
export const FEATURED_PROFILE_PROJECTS: ProjectCardData[] = [
  {
    id: "satujarak",
    title: "SatuJarak",
    category: "Laravel · Supabase S3 · Blade",
    status: "Sep – Nov 2026",
    statusType: "emerald",
    link: "https://satujarak.vercel.app/",
    description:
      "Digital village service portal for Desa Jarak featuring Supabase Storage (S3) integration, real-time submission data management, and responsive Laravel Blade interfaces.",
    skills: [
      "Laravel",
      "PHP",
      "Supabase Storage S3",
      "Blade",
      "JavaScript",
      "CSS",
    ],
    theme: "emerald",
    highlights: [
      "Integrated Supabase Storage (S3) for submission file uploads and engineered a local storage fallback mechanism to ensure reliable access to official letters and documents.",
      "Refined backend exception handlers, authentication redirect validation, and database queries to replace static rendering with real-time submission data presentation.",
      "Customized user interfaces built with Laravel Blade, CSS, and JavaScript through service modal tailoring, village potential showcase updates, and mobile admin sidebar navigation fixes.",
    ],
  },
  {
    id: "posyandu-smart",
    title: "Posyandu Smart",
    category: "Front-End Web Development",
    status: "Sep – Oct 2026",
    statusType: "emerald",
    description:
      "Responsive web interface built with Laravel Blade, HTML, CSS, and JavaScript to digitize community health post (Posyandu) service recording workflows dynamically.",
    skills: ["Laravel Blade", "HTML", "CSS", "JavaScript"],
    theme: "teal",
    highlights: [
      "Designed and implemented a responsive, user-friendly UI using Laravel Blade, CSS, and JavaScript to digitize community health post (Posyandu) service recording workflows.",
      "Built interactive pages and UI components for participant registration, health worker (kader) master data management, and report recapitulation dashboards.",
      "Integrated real-time client-side data updates with backend services so health records render dynamically without full page reloads.",
    ],
  },
  {
    id: "deteksi-dini-kerusakan-jalan",
    title: "Deteksi Dini Kerusakan Jalan",
    category: "UI/UX Design",
    status: "Jul – Oct 2025",
    statusType: "blue",
    link: FIGMA_ROAD_DAMAGE_URL,
    description:
      "End-to-end Figma UI/UX design for an early road damage and hazard detection app powered by satellite and drone imagery, from user flows to interactive prototype.",
    skills: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
    theme: "indigo",
    highlights: [
      "Designed end-to-end UI/UX in Figma for an early road damage and potential hazard detection application using satellite and drone imagery, covering user flows, wireframes, and an interactive prototype.",
      "Crafted clear, intuitive visual layouts presenting road damage and hazard detection insights so users can make rapid, informed decisions.",
      "Collaborated closely with the development team to translate design specifications into actionable implementation requirements.",
    ],
  },
];

export const ALL_WORK_PROJECTS: ProjectCardData[] = [
  ...FEATURED_PROFILE_PROJECTS,
];
