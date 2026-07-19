import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { GitHubProjects } from "@/components/sections/GitHubProjects";
import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { PageTransition } from "@/components/layout/PageTransition";
import {
  computeGitHubStats,
  getGitHubProfile,
  getGitHubRepos,
} from "@/lib/github";
import { getMergedProfile } from "@/lib/profile";
import { Suspense } from "react";

async function GitHubSection() {
  const [profile, repos] = await Promise.all([
    getGitHubProfile(),
    getGitHubRepos(),
  ]);
  const stats = computeGitHubStats(profile, repos);
  return <GitHubProjects repos={repos} stats={stats} />;
}

function GitHubSkeleton() {
  return (
    <section className="section-padding" aria-busy="true" aria-label="Loading GitHub projects">
      <div className="container-narrow space-y-6">
        <div className="h-10 w-64 animate-pulse rounded-lg bg-white/5" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-48 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [merged, repos] = await Promise.all([
    getMergedProfile(),
    getGitHubRepos(),
  ]);

  return (
    <PageTransition>
      <Hero profile={merged} />
      <About profile={merged} projectCount={repos.length || merged.publicRepos} />
      <TechStack />
      <FeaturedProjects />
      <Suspense fallback={<GitHubSkeleton />}>
        <GitHubSection />
      </Suspense>
      <Experience />
      <Certifications />
      <Contact />
    </PageTransition>
  );
}
