"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { siteConfig } from "@/data/site-config";
import type { MergedProfile } from "@/lib/profile";
import { motion } from "framer-motion";
import Image from "next/image";

interface AboutProps {
  profile: MergedProfile;
  projectCount: number;
}

export function About({ profile, projectCount }: AboutProps) {
  const stats = [
    { label: "Years building", value: `${siteConfig.yearsExperience}+` },
    { label: "Public projects", value: `${projectCount}+` },
    { label: "Certifications", value: `${certifications.length}` },
    { label: "GitHub followers", value: `${profile.followers}` },
  ];

  return (
    <section
      id="about"
      className="section-padding relative"
      aria-labelledby="about-heading"
    >
      <div className="container-narrow">
        <SectionHeading
          label="About"
          title="Engineering products people enjoy using"
          description="Focused on clarity, performance, and craft — from first commit to production."
          id="about-heading"
        />

        <div className="grid items-start gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard gradient className="overflow-hidden p-1.5" hover>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[0.9rem]">
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.name} avatar`}
                  fill
                  sizes="300px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute right-0 bottom-0 left-0 p-5">
                  <p className="font-display text-lg font-semibold tracking-tight">
                    {profile.name}
                  </p>
                  {profile.location && (
                    <p className="mt-1 font-mono text-[11px] tracking-wide text-muted">
                      {profile.location}
                    </p>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <GlassCard className="p-7 sm:p-9" strong>
              <p className="text-[15px] leading-[1.8] text-muted sm:text-lg">
                {profile.bio} I care about thoughtful interfaces, clean
                architecture, and shipping work that feels finished — not just
                functional. Prefer to review career history on{" "}
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline-offset-4 transition-colors hover:text-accent-secondary hover:underline"
                  data-cursor="hover"
                >
                  LinkedIn
                </a>
                , where experience stays current.
              </p>
            </GlassCard>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + i * 0.05 }}
                >
                  <GlassCard className="p-4 text-center sm:p-5" hover>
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
