import { featuredProjects } from "@/data/featured-projects";
import { siteConfig } from "@/data/site-config";
import { getGitHubRepos } from "@/lib/github";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const repos = await getGitHubRepos();
  const base = siteConfig.url;

  const projectEntries: MetadataRoute.Sitemap = [
    ...featuredProjects.map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...repos.map((r) => ({
      url: `${base}/projects/${r.name}`,
      lastModified: new Date(r.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];

  const seen = new Set<string>();
  const uniqueProjects = projectEntries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...uniqueProjects,
  ];
}
