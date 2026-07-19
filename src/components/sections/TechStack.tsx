"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { marqueeSkills, techStack } from "@/data/tech-stack";
import { motion } from "framer-motion";

export function TechStack() {
  return (
    <section
      id="tech"
      className="section-padding relative overflow-hidden"
      aria-labelledby="tech-heading"
    >
      <div className="container-narrow">
        <SectionHeading
          label="Capabilities"
          title="Tools I use with confidence"
          description="A focused stack for shipping reliable, modern web products end to end."
          id="tech-heading"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {techStack.map((category, i) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
            >
              <GlassCard className="group h-full p-5 sm:p-6" hover gradient>
                <h3 className="mb-5 font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
                  {category.name}
                </h3>
                <ul className="space-y-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-2.5 text-sm text-muted transition-colors group-hover:text-foreground/90"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
                      {item.name}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-white/5 py-5">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="font-mono text-sm tracking-[0.15em] text-muted/50 uppercase"
            >
              {skill}
              <span className="ml-10 text-accent/30">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
