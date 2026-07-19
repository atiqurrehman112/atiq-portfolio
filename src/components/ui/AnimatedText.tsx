"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  delay?: number;
  gradient?: boolean;
}

export function AnimatedText({
  text,
  className,
  as: Tag = "h1",
  delay = 0,
  gradient = true,
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <Tag
      className={cn("flex flex-wrap gap-x-[0.28em]", className)}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-1">
          <motion.span
            className={cn("inline-block", gradient && "gradient-text")}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.75,
              delay: delay + i * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
