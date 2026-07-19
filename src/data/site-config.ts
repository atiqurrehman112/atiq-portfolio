import type { SiteConfig } from "@/types/content";

export const siteConfig: SiteConfig = {
  name: "Atiq Ur Rehman",
  title: "Software Engineer",
  description:
    "I design and build modern web products — clean architecture, thoughtful interfaces, and production-ready performance.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://atiqurrehman.vercel.app",
  githubUsername: "atiqurrehman112",
  email: "atiqurrehman@example.com",
  linkedinUrl: "https://www.linkedin.com/in/atiq261/",
  yearsExperience: 3,
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#tech" },
    { label: "Work", href: "#featured" },
    { label: "Open Source", href: "#github" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  social: [
    {
      label: "GitHub",
      href: "https://github.com/atiqurrehman112",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/atiq261/",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:atiqurrehman@example.com",
      icon: "email",
    },
  ],
};
