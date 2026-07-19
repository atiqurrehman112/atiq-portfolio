"use client";

import {
  ArrowRightIcon,
  ExternalLinkIcon,
  GitHubIcon,
} from "@/components/ui/Icons";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects } from "@/data/featured-projects";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function FeaturedProjects() {
  const [primary, ...rest] = featuredProjects;

  return (
    <section
      id="featured"
      className="section-padding relative"
      aria-labelledby="featured-heading"
    >
      <div className="container-narrow">
        <SectionHeading
          label="Selected Work"
          title="Projects built with intention"
          description="A curated set of builds that show product thinking, technical depth, and attention to detail."
          id="featured-heading"
        />

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {primary && (
            <motion.div
              className="lg:row-span-2"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
            >
              <ProjectCard project={primary} large />
            </motion.div>
          )}

          {rest.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: 0.08 + i * 0.08 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  large = false,
}: {
  project: (typeof featuredProjects)[number];
  large?: boolean;
}) {
  return (
    <GlassCard
      className={cn(
        "group relative flex h-full flex-col overflow-hidden",
        large && "min-h-[520px]",
      )}
      hover
      gradient
    >
      <div
        className={cn(
          "relative overflow-hidden",
          large ? "aspect-[16/11] flex-1" : "aspect-video",
        )}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={
            large
              ? "(max-width: 1024px) 100vw, 50vw"
              : "(max-width: 1024px) 100vw, 40vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070b] via-[#07070b]/55 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[10px] tracking-wider text-accent backdrop-blur-md uppercase">
            Case study
          </span>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, large ? 6 : 4).map((t) => (
            <li
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-wide text-muted"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <MagneticButton
            href={`/projects/${project.slug}`}
            variant="primary"
            className="!px-4 !py-2.5 text-xs"
          >
            View project
            <ArrowRightIcon />
          </MagneticButton>
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent/30 hover:text-foreground"
              data-cursor="hover"
              aria-label={`${project.title} on GitHub`}
            >
              <GitHubIcon className="h-4 w-4" />
            </Link>
          )}
          {project.liveUrl && project.liveUrl !== "/" && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent/30 hover:text-foreground"
              data-cursor="hover"
              aria-label={`${project.title} live site`}
            >
              <ExternalLinkIcon />
            </Link>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
