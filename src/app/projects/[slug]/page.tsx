import { PageTransition } from "@/components/layout/PageTransition";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  ForkIcon,
  GitHubIcon,
  StarIcon,
} from "@/components/ui/Icons";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  featuredProjects,
  getFeaturedProject,
} from "@/data/featured-projects";
import {
  getGitHubRepo,
  getGitHubRepos,
  getLanguageColor,
} from "@/lib/github";
import { createMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDistanceToNow } from "date-fns";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const repos = await getGitHubRepos();
  const featuredSlugs = featuredProjects.map((p) => ({ slug: p.slug }));
  const repoSlugs = repos.map((r) => ({ slug: r.name }));

  const seen = new Set<string>();
  return [...featuredSlugs, ...repoSlugs].filter(({ slug }) => {
    if (seen.has(slug)) return false;
    seen.add(slug);
    return true;
  });
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const featured = getFeaturedProject(slug);
  if (featured) {
    return createMetadata({
      title: featured.title,
      description: featured.description,
      path: `/projects/${slug}`,
      image: featured.image,
    });
  }

  const repo = await getGitHubRepo(slug);
  if (repo) {
    return createMetadata({
      title: repo.name,
      description: repo.description || `GitHub repository ${repo.name}`,
      path: `/projects/${slug}`,
    });
  }

  return createMetadata({ title: "Project not found" });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const featured = getFeaturedProject(slug);

  if (featured) {
    return (
      <PageTransition>
        <article className="pt-28 pb-20">
          <div className="container-narrow px-5 sm:px-8 lg:px-12">
            <BackLink />

            <div className="relative mt-6 aspect-[21/9] overflow-hidden rounded-3xl">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
            </div>

            <header className="mt-10 max-w-3xl">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Featured Project
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                {featured.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {featured.longDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {featured.githubUrl && (
                  <MagneticButton href={featured.githubUrl} external>
                    <GitHubIcon />
                    Source
                  </MagneticButton>
                )}
                {featured.liveUrl && (
                  <MagneticButton
                    href={featured.liveUrl}
                    external={featured.liveUrl.startsWith("http")}
                    variant="secondary"
                  >
                    Live Demo
                    <ExternalLinkIcon />
                  </MagneticButton>
                )}
              </div>
            </header>

            <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <GlassCard className="p-6 sm:p-8" strong>
                <h2 className="text-xl font-semibold">Highlights</h2>
                <ul className="mt-4 space-y-3">
                  {featured.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard className="p-6" gradient>
                <h2 className="text-sm font-semibold tracking-wide text-accent uppercase">
                  Tech Stack
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-white/5 px-3 py-1.5 font-mono text-xs text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>

            <RelatedProjects currentSlug={slug} />
          </div>
        </article>
      </PageTransition>
    );
  }

  const repo = await getGitHubRepo(slug);
  if (!repo) notFound();

  return (
    <PageTransition>
      <article className="pt-28 pb-20">
        <div className="container-narrow px-5 sm:px-8 lg:px-12">
          <BackLink />

          <header className="mt-8 max-w-3xl">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              GitHub Repository
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              {repo.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {repo.description || "No description provided for this repository."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <MagneticButton href={repo.html_url} external>
                <GitHubIcon />
                View on GitHub
              </MagneticButton>
              {repo.homepage && (
                <MagneticButton href={repo.homepage} external variant="secondary">
                  Homepage
                  <ExternalLinkIcon />
                </MagneticButton>
              )}
            </div>
          </header>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Stars",
                value: repo.stargazers_count,
                icon: <StarIcon className="text-warning" />,
              },
              {
                label: "Forks",
                value: repo.forks_count,
                icon: <ForkIcon />,
              },
              {
                label: "Language",
                value: repo.language || "N/A",
                icon: (
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: getLanguageColor(repo.language),
                    }}
                  />
                ),
              },
              {
                label: "Updated",
                value: formatDistanceToNow(new Date(repo.updated_at), {
                  addSuffix: true,
                }),
                icon: null,
              },
            ].map((stat) => (
              <GlassCard key={stat.label} className="p-4" hover>
                <div className="flex items-center gap-2 text-muted">
                  {stat.icon}
                  <span className="text-xs">{stat.label}</span>
                </div>
                <p className="mt-2 font-mono text-lg text-foreground">
                  {stat.value}
                </p>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="mt-8 p-6 sm:p-8" strong>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted">Full name</dt>
                <dd className="mt-1 font-mono text-sm">{repo.full_name}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Created</dt>
                <dd className="mt-1 font-mono text-sm">
                  {formatDate(repo.created_at)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Last push</dt>
                <dd className="mt-1 font-mono text-sm">
                  {formatDate(repo.pushed_at)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Default branch</dt>
                <dd className="mt-1 font-mono text-sm">{repo.default_branch}</dd>
              </div>
            </dl>

            {repo.topics.length > 0 && (
              <div className="mt-6">
                <h2 className="text-xs tracking-widest text-accent uppercase">
                  Topics
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {repo.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </GlassCard>

          <RelatedProjects currentSlug={slug} />
        </div>
      </article>
    </PageTransition>
  );
}

function BackLink() {
  return (
    <Link
      href="/#github"
      className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      data-cursor="hover"
    >
      <ArrowRightIcon className="rotate-180" />
      Back to projects
    </Link>
  );
}

function RelatedProjects({ currentSlug }: { currentSlug: string }) {
  const related = featuredProjects
    .filter((p) => p.slug !== currentSlug)
    .slice(0, 2);

  if (!related.length) return null;

  return (
    <div className="mt-16">
      <h2 className="mb-6 text-xl font-semibold">More projects</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {related.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} data-cursor="hover">
            <GlassCard className="overflow-hidden p-0" hover>
              <div className="relative aspect-video">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted">
                  {project.description}
                </p>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
