import type { Certification } from "@/types/content";

/**
 * Maintain this file manually — add credentials from LinkedIn or issuers.
 */
export const certifications: Certification[] = [
  {
    id: "cert-1",
    name: "Meta Front-End Developer",
    issuer: "Meta / Coursera",
    date: "2024",
    credentialUrl: "https://www.coursera.org",
  },
  {
    id: "cert-2",
    name: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2023",
    credentialUrl: "https://www.freecodecamp.org",
  },
  {
    id: "cert-3",
    name: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2023",
    credentialUrl: "https://www.freecodecamp.org",
  },
  {
    id: "cert-4",
    name: "Git & GitHub Essentials",
    issuer: "Online Course",
    date: "2022",
  },
];
