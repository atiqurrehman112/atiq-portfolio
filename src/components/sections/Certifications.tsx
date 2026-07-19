"use client";

import { CertificateIcon, ExternalLinkIcon } from "@/components/ui/Icons";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";
import { motion } from "framer-motion";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section-padding relative"
      aria-labelledby="certifications-heading"
    >
      <div className="container-narrow">
        <SectionHeading
          label="Credentials"
          title="Learning that compounds"
          description="Certifications and courses that reinforce how I build and ship software."
          id="certifications-heading"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
            >
              <GlassCard className="flex h-full flex-col p-5 sm:p-6" hover gradient>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <CertificateIcon />
                </div>
                <h3 className="font-display text-sm font-semibold tracking-tight text-foreground">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-xs text-muted">{cert.issuer}</p>
                <p className="mt-3 font-mono text-[10px] tracking-wide text-muted-foreground">
                  {cert.date}
                </p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-accent transition-colors hover:text-accent-secondary"
                    data-cursor="hover"
                  >
                    View credential
                    <ExternalLinkIcon className="h-3 w-3" />
                  </a>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
