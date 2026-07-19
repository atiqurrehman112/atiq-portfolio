"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";
import { CloseIcon, LinkedInIcon, MenuIcon } from "@/components/ui/Icons";
import { siteConfig } from "@/data/site-config";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const SECTION_IDS = [
  "about",
  "tech",
  "featured",
  "github",
  "experience",
  "certifications",
  "contact",
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-400",
        scrolled || open
          ? "glass-strong border-b border-white/5 py-3"
          : "bg-transparent py-5",
      )}
    >
      <nav
        className="container-narrow flex items-center justify-between px-5 sm:px-8 lg:px-12"
        aria-label="Primary"
      >
        <Link
          href="/"
          className="font-display text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
          data-cursor="hover"
        >
          <span className="gradient-text">{siteConfig.name.split(" ")[0]}</span>
          <span className="text-muted-foreground">.dev</span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {siteConfig.nav.map((item) => {
            const id = item.href.replace("#", "");
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[13px] transition-colors",
                    active === id
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                  data-cursor="hover"
                >
                  {item.label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
          <li className="ml-3">
            <MagneticButton
              href={siteConfig.linkedinUrl}
              external
              variant="secondary"
              className="!px-4 !py-2 text-xs"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              LinkedIn
            </MagneticButton>
          </li>
        </ul>

        <button
          type="button"
          className="rounded-lg p-2 text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/5 lg:hidden"
          >
            <ul className="container-narrow flex flex-col gap-1 px-5 py-6 sm:px-8">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="block rounded-xl px-4 py-3 font-display text-lg text-muted transition-colors hover:bg-white/5 hover:text-foreground"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-4 px-4">
                <MagneticButton
                  href={siteConfig.linkedinUrl}
                  external
                  className="w-full"
                >
                  <LinkedInIcon />
                  Connect on LinkedIn
                </MagneticButton>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
