import type {
  GitHubProfile,
  GitHubRepo,
  GitHubStats,
  LanguageBreakdown,
} from "@/types/github";
import { siteConfig } from "@/data/site-config";

const GITHUB_USERNAME = siteConfig.githubUsername;
const REVALIDATE_SECONDS = 3600;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  Dart: "#00B4AB",
  Shell: "#89e051",
  Vue: "#41b883",
  PHP: "#4F5D95",
  Ruby: "#701516",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Markdown: "#083fa1",
};

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "personal-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function githubFetch<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://api.github.com${path}`, {
      headers: getHeaders(),
      next: { revalidate: REVALIDATE_SECONDS, tags: ["github"] },
    });

    if (!res.ok) {
      console.error(`GitHub API error ${res.status}: ${path}`);
      return null;
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error(`GitHub fetch failed for ${path}:`, error);
    return null;
  }
}

export async function getGitHubProfile(): Promise<GitHubProfile | null> {
  return githubFetch<GitHubProfile>(`/users/${GITHUB_USERNAME}`);
}

export async function getGitHubRepos(
  includeForks = false,
): Promise<GitHubRepo[]> {
  const repos = await githubFetch<GitHubRepo[]>(
    `/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated&direction=desc`,
  );

  if (!repos) return [];

  return repos
    .filter((repo) => !repo.archived && !repo.disabled)
    .filter((repo) => includeForks || !repo.fork)
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return (
        new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
      );
    });
}

export async function getGitHubRepo(
  name: string,
): Promise<GitHubRepo | null> {
  return githubFetch<GitHubRepo>(`/repos/${GITHUB_USERNAME}/${name}`);
}

export function computeGitHubStats(
  profile: GitHubProfile | null,
  repos: GitHubRepo[],
): GitHubStats {
  const languageCounts: Record<string, number> = {};
  let totalStars = 0;
  let totalForks = 0;

  for (const repo of repos) {
    totalStars += repo.stargazers_count;
    totalForks += repo.forks_count;
    if (repo.language) {
      languageCounts[repo.language] =
        (languageCounts[repo.language] || 0) + 1;
    }
  }

  const totalLangRepos = Object.values(languageCounts).reduce(
    (a, b) => a + b,
    0,
  );

  const languages: LanguageBreakdown[] = Object.entries(languageCounts)
    .map(([language, count]) => ({
      language,
      count,
      percentage:
        totalLangRepos > 0
          ? Math.round((count / totalLangRepos) * 100)
          : 0,
      color: LANGUAGE_COLORS[language] || "#5eead4",
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    totalStars,
    totalForks,
    publicRepos: profile?.public_repos ?? repos.length,
    followers: profile?.followers ?? 0,
    languages,
  };
}

export function getLanguageColor(language: string | null): string {
  if (!language) return "#64748b";
  return LANGUAGE_COLORS[language] || "#5eead4";
}
