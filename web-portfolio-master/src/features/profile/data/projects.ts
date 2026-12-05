import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    id: "satujarak",
    title: "SatuJarak — Digital Village Service Portal",
    period: { start: "09.2026", end: "11.2026" },
    link: "https://satujarak.vercel.app/",
    category: "Full-Stack Web Development",
    badge: "Laravel + Supabase",
    skills: [
      "Laravel",
      "PHP",
      "Supabase Storage S3",
      "Blade",
      "JavaScript",
      "CSS",
    ],
    description: `Integrated Supabase Storage (S3) with a local storage fallback mechanism, refined real-time submission data rendering, and tailored responsive Laravel Blade interfaces across public village services and mobile admin views.`,
    isExpanded: true,
  },
  {
    id: "posyandu-smart",
    title: "Posyandu Smart",
    period: { start: "09.2026", end: "10.2026" },
    link: "#",
    category: "Front-End Web Development",
    badge: "Laravel Blade UI",
    skills: ["Laravel Blade", "HTML", "CSS", "JavaScript"],
    description: `Designed and implemented a responsive, user-friendly web interface with Laravel Blade, CSS, and JavaScript to digitize community health post (Posyandu) service workflows with real-time client-side data updates.`,
    isExpanded: true,
  },
  {
    id: "deteksi-dini-kerusakan-jalan",
    title: "Deteksi Dini Kerusakan Jalan",
    period: { start: "07.2025", end: "10.2025" },
    link: "https://www.figma.com/proto/R1TBzB3lqOBMqJWTz8TYou/TIMTAM?node-id=235-94&starting-point-node-id=235%3A94&t=5zvd8P5UqSGQIZg5-1",
    category: "UI/UX Design",
    badge: "Figma Prototype",
    skills: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
    description: `Designed end-to-end UI/UX in Figma for an early road damage and hazard detection application powered by satellite and drone imagery, spanning user flows, wireframes, and an interactive prototype.`,
    isExpanded: true,
  },
];
