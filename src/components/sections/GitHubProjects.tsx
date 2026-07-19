"use client";

import {
  ExternalLinkIcon,
  ForkIcon,
  GitHubIcon,
  StarIcon,
} from "@/components/ui/Icons";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site-config";
import { getLanguageColor } from "@/lib/github";
import { formatDate } from "@/lib/utils";
import type { GitHubRepo, GitHubStats } from "@/types/github";
import { motion } from "framer-motion";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

interface GitHubProjectsProps {
  repos: GitHubRepo[];
  stats: GitHubStats;
}

export function GitHubProjects({ repos, stats }: GitHubProjectsProps) {
  const displayed = repos.slice(0, 9);

  return (
    <section
      id="github"
      className="section-padding relative"
      aria-labelledby="github-heading"
    >
      <div className="container-narrow">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="Open Source"
            title="Code in the open"
            description="Live from GitHub — stats and repositories refresh automatically as new work ships."
            id="github-heading"
            className="mb-0"
          />
          <MagneticButton
            href={`https://github.com/${siteConfig.githubUsername}`}
            external
            variant="secondary"
            className="shrink-0 self-start lg:self-auto"
          >
            <GitHubIcon />
            View all on GitHub
          </MagneticButton>
        </div>

        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Public Repos", value: stats.publicRepos },
            { label: "Total Stars", value: stats.totalStars },
            { label: "Total Forks", value: stats.totalForks },
            { label: "Followers", value: stats.followers },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="p-5 text-center" hover>
                <p className="font-display text-2xl font-semibold tracking-tight gradient-text">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[11px] tracking-wide text-muted">
                  {stat.label}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {stats.languages.length > 0 && (
          <GlassCard className="mb-10 p-6" strong>
            <h3 className="mb-4 font-mono text-xs tracking-widest text-accent uppercase">
              Language Breakdown
            </h3>
            <div className="mb-4 flex h-3 overflow-hidden rounded-full bg-white/5">
              {stats.languages.map((lang) => (
                <div
                  key={lang.language}
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                  title={`${lang.language}: ${lang.percentage}%`}
                />
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {stats.languages.map((lang) => (
                <li
                  key={lang.language}
                  className="flex items-center gap-2 text-xs text-muted"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                  {lang.language}
                  <span className="font-mono text-muted-foreground">
                    {lang.percentage}%
                  </span>
                </li>
              ))}
            </ul>
          </GlassCard>
        )}

        {displayed.length === 0 ? (
          <GlassCard className="p-8 text-center text-muted">
            Unable to load repositories right now. Check back soon or visit{" "}
            <a
              href={`https://github.com/${siteConfig.githubUsername}`}
              className="text-accent hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            .
          </GlassCard>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayed.map((repo, i) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 3) * 0.06, duration: 0.5 }}
              >
                <RepoCard repo={repo} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <GlassCard className="flex h-full flex-col p-5" hover gradient>
      <div className="mb-3 flex items-start justify-between gap-2">
        <Link
          href={`/projects/${repo.name}`}
          className="text-base font-semibold text-foreground transition-colors hover:text-accent"
          data-cursor="hover"
        >
          {repo.name}
        </Link>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted transition-colors hover:text-foreground"
          aria-label={`Open ${repo.name} on GitHub`}
          data-cursor="hover"
        >
          <ExternalLinkIcon />
        </a>
      </div>

      <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
        {repo.description || "No description provided."}
      </p>

      {repo.topics.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((topic) => (
            <li
              key={topic}
              className="rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent"
            >
              {topic}
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap items-center gap-3 border-t border-white/5 pt-3 text-xs text-muted">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: getLanguageColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <StarIcon className="text-warning" />
          {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1">
          <ForkIcon />
          {repo.forks_count}
        </span>
        <span
          className="ml-auto font-mono text-[10px] text-muted-foreground"
          title={formatDate(repo.updated_at)}
        >
          {formatDistanceToNow(new Date(repo.updated_at), { addSuffix: true })}
        </span>
      </div>
    </GlassCard>
  );
}
