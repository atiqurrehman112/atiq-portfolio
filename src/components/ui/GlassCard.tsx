import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  strong?: boolean;
  gradient?: boolean;
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  strong = false,
  gradient = false,
  hover = false,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl",
        strong ? "glass-strong" : "glass",
        gradient && "gradient-border",
        hover &&
          "transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.35),0_0_0_1px_rgba(94,234,212,0.08)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
