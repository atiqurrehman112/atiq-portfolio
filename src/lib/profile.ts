import { getGitHubProfile } from "@/lib/github";
import { siteConfig } from "@/data/site-config";

export interface MergedProfile {
  name: string;
  bio: string;
  avatarUrl: string;
  location: string | null;
  htmlUrl: string;
  login: string;
  publicRepos: number;
  followers: number;
}

export async function getMergedProfile(): Promise<MergedProfile> {
  const github = await getGitHubProfile();

  return {
    name: github?.name || siteConfig.name,
    bio:
      github?.bio ||
      siteConfig.description,
    avatarUrl:
      github?.avatar_url ||
      `https://avatars.githubusercontent.com/${siteConfig.githubUsername}`,
    location: github?.location ?? null,
    htmlUrl: github?.html_url || `https://github.com/${siteConfig.githubUsername}`,
    login: github?.login || siteConfig.githubUsername,
    publicRepos: github?.public_repos ?? 0,
    followers: github?.followers ?? 0,
  };
}
