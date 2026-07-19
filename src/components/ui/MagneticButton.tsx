"use client";

import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import gsap from "gsap";
import Link from "next/link";
import {
  type ButtonHTMLAttributes,
  type ReactNode,
  useRef,
} from "react";

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function MagneticButton({
  children,
  href,
  external,
  variant = "primary",
  className,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(ref.current, {
      x: x * 0.28,
      y: y * 0.28,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: "elastic.out(1, 0.45)",
    });
  };

  const variants = {
    primary:
      "bg-accent text-background shadow-[0_0_0_1px_rgba(94,234,212,0.25),0_8px_28px_rgba(94,234,212,0.18)] hover:bg-accent-secondary hover:shadow-[0_0_0_1px_rgba(103,232,249,0.35),0_12px_36px_rgba(94,234,212,0.28)]",
    secondary:
      "glass text-foreground hover:border-white/20 hover:bg-white/[0.06]",
    ghost:
      "bg-transparent text-muted hover:text-foreground hover:bg-white/[0.04]",
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-tight transition-all duration-300 will-change-transform",
    variants[variant],
    className,
  );

  if (href) {
    const linkProps = external
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};

    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="hover"
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="hover"
      {...props}
    >
      {children}
    </button>
  );
}
