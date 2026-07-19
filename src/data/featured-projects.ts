import type { FeaturedProject } from "@/types/content";

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    description:
      "A refined, interactive portfolio experience — motion, 3D, and live GitHub data without sacrificing performance.",
    longDescription:
      "An award-inspired personal portfolio featuring glass surfaces, magnetic interactions, a 3D hero scene, dynamic GitHub integration with ISR, and fully accessible responsive layouts. Built for craft and production readiness.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js"],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
    liveUrl: "/",
    githubUrl: "https://github.com/atiqurrehman112",
    highlights: [
      "Dynamic GitHub repository sync with hourly revalidation",
      "Custom magnetic cursor and button interactions",
      "Lazy-loaded React Three Fiber hero scene",
      "SEO-optimized with Open Graph and JSON-LD",
    ],
    featured: true,
  },
  {
    slug: "fullstack-web-app",
    title: "Full-Stack Web Application",
    description:
      "A scalable product foundation with authentication, typed APIs, and a polished dashboard experience.",
    longDescription:
      "End-to-end product experience covering auth flows, API design, responsive UI, and deployment pipelines. Focused on clean architecture, type safety, and production readiness.",
    tech: ["React", "Node.js", "TypeScript", "PostgreSQL", "REST API"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    githubUrl: "https://github.com/atiqurrehman112",
    highlights: [
      "Secure authentication and role-based access",
      "Responsive dashboard with data visualization",
      "Clean API layer with typed contracts",
    ],
    featured: true,
  },
  {
    slug: "developer-tools",
    title: "Developer Productivity Tools",
    description:
      "Practical tooling that removes friction from everyday engineering workflows.",
    longDescription:
      "A collection of practical developer tools and automation scripts designed to reduce friction in day-to-day engineering work—from scaffolding to CI helpers.",
    tech: ["TypeScript", "Node.js", "CLI", "Automation"],
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=80",
    githubUrl: "https://github.com/atiqurrehman112",
    highlights: [
      "CLI-first design for fast iteration",
      "Composable scripts for common workflows",
      "Clear documentation and examples",
    ],
    featured: true,
  },
];

export function getFeaturedProject(slug: string): FeaturedProject | undefined {
  return featuredProjects.find((p) => p.slug === slug);
}
