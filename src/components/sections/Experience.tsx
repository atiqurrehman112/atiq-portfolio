"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { siteConfig } from "@/data/site-config";
import { motion } from "framer-motion";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding relative"
      aria-labelledby="experience-heading"
    >
      <div className="container-narrow">
        <div className="mb-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label="Experience"
            title="Where I've contributed"
            description="Roles and education maintained locally for accuracy — aligned with LinkedIn."
            id="experience-heading"
            className="mb-0"
          />
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-10 shrink-0 font-mono text-[11px] tracking-wide text-accent transition-colors hover:text-accent-secondary"
            data-cursor="hover"
          >
            Full profile on LinkedIn →
          </a>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <div
            className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-accent/70 via-accent/20 to-transparent sm:left-[19px]"
            aria-hidden
          />

          <ul className="space-y-6">
            {experience.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative pl-12 sm:pl-14"
              >
                <div
                  className="absolute top-7 left-2.5 z-10 h-3.5 w-3.5 rounded-full border-2 border-background bg-accent shadow-[0_0_16px_rgba(94,234,212,0.45)] sm:left-3.5"
                  aria-hidden
                />

                <GlassCard className="p-5 sm:p-6" hover gradient>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {item.company}
                        {item.location ? ` · ${item.location}` : ""}
                      </p>
                    </div>
                    <p className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] tracking-wide text-accent">
                      {item.startDate} — {item.endDate}
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {item.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.li>
            ))}
          </ul>
        </div>

        {education.length > 0 && (
          <div className="mt-20">
            <h3 className="mb-6 font-mono text-[11px] tracking-[0.28em] text-accent uppercase">
              Education
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <GlassCard className="h-full p-6" hover>
                    <p className="font-mono text-[11px] text-accent">
                      {edu.startDate} — {edu.endDate}
                    </p>
                    <h4 className="mt-2 font-display font-semibold tracking-tight text-foreground">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-muted">
                      {edu.institution}
                      {edu.location ? ` · ${edu.location}` : ""}
                    </p>
                    {edu.description && (
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {edu.description}
                      </p>
                    )}
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
