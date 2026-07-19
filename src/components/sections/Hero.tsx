"use client";

import { AnimatedText } from "@/components/ui/AnimatedText";
import { GradientOrb } from "@/components/ui/GradientOrb";
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ui/Icons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { siteConfig } from "@/data/site-config";
import type { MergedProfile } from "@/lib/profile";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-44 w-44 animate-pulse rounded-full bg-accent/15 blur-3xl" />
    </div>
  ),
});

interface HeroProps {
  profile: MergedProfile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" aria-hidden />
      <GradientOrb className="-top-40 -left-40 h-[28rem] w-[28rem] opacity-70" color="cyan" />
      <GradientOrb className="-right-32 bottom-0 h-96 w-96 opacity-50" color="mixed" />

      <div className="container-narrow relative z-10 grid items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-12">
        <div>
          <motion.div
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="status-dot" aria-hidden />
            <span className="font-mono text-[11px] tracking-wide text-muted">
              Available for opportunities
            </span>
          </motion.div>

          <motion.p
            className="mb-4 font-mono text-[11px] tracking-[0.28em] text-accent uppercase"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            {siteConfig.title}
          </motion.p>

          <h1 id="hero-heading" className="sr-only">
            {profile.name} — {siteConfig.title}
          </h1>

          <AnimatedText
            text={profile.name}
            as="p"
            className="font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[1.02] font-semibold tracking-[-0.04em]"
          />

          <motion.p
            className="mt-7 max-w-md text-[15px] leading-[1.7] text-muted sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            {profile.bio || siteConfig.description}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <MagneticButton href="#featured">
              View selected work
              <ArrowRightIcon />
            </MagneticButton>
            <MagneticButton
              href={siteConfig.linkedinUrl}
              external
              variant="secondary"
            >
              <LinkedInIcon />
              LinkedIn
            </MagneticButton>
            <MagneticButton href={profile.htmlUrl} external variant="ghost">
              <GitHubIcon />
              GitHub
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto h-[340px] w-full max-w-lg lg:h-[460px] lg:max-w-none"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-6 rounded-full bg-accent/10 blur-3xl animate-float-slow" />
          <div className="gradient-border absolute inset-0 rounded-[2rem] bg-surface/40" />
          <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
            <HeroScene />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15 }}
        aria-label="Scroll to about section"
        data-cursor="hover"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
          Explore
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-accent via-accent/40 to-transparent" />
      </motion.a>
    </section>
  );
}
