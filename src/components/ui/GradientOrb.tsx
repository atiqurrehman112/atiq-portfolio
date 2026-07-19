import { cn } from "@/lib/utils";

interface GradientOrbProps {
  className?: string;
  color?: "violet" | "cyan" | "mixed";
}

export function GradientOrb({ className, color = "mixed" }: GradientOrbProps) {
  const colors = {
    violet: "bg-teal-400/20",
    cyan: "bg-cyan-400/20",
    mixed: "bg-gradient-to-br from-teal-400/25 to-cyan-300/15",
  };

  return (
    <div
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl",
        colors[color],
        className,
      )}
      aria-hidden
    />
  );
}
