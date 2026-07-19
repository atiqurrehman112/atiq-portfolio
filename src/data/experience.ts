import type { ExperienceItem } from "@/types/content";

/**
 * Maintain this file manually to mirror LinkedIn experience.
 * LinkedIn profile data cannot be reliably fetched automatically.
 */
export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Software Engineer",
    company: "Your Company",
    location: "Remote",
    startDate: "2023",
    endDate: "Present",
    description:
      "Designing and shipping modern web applications with a focus on performance, accessibility, and maintainable architecture. Partnering with product and design to deliver polished user experiences.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
  },
  {
    id: "exp-2",
    role: "Full-Stack Developer",
    company: "Previous Role",
    location: "Hybrid",
    startDate: "2021",
    endDate: "2023",
    description:
      "Owned features across frontend and backend systems. Improved reliability, integrated APIs, and contributed to shared UI foundations used across multiple products.",
    skills: ["JavaScript", "React", "REST APIs", "SQL", "Git"],
  },
  {
    id: "exp-3",
    role: "Frontend Developer Intern",
    company: "Internship / Freelance",
    location: "Remote",
    startDate: "2020",
    endDate: "2021",
    description:
      "Translated designs into responsive interfaces, built reusable components, and developed modern frontend tooling and collaboration habits.",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
];
