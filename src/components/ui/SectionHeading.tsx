"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  id?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "left",
  id,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={cn(
        "mb-14 max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-8 bg-gradient-to-r from-accent to-transparent" aria-hidden />
        <p className="font-mono text-[11px] tracking-[0.28em] text-accent uppercase">
          {label}
        </p>
      </div>
      <h2
        id={id}
        className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl md:text-[2.75rem] md:leading-[1.15]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
