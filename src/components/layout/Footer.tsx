import {
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ui/Icons";
import { siteConfig } from "@/data/site-config";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
  twitter: GitHubIcon,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent" />
      <div className="section-padding !py-12">
        <div className="container-narrow flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <p className="font-display text-sm font-medium tracking-tight text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-1 font-mono text-xs text-muted">
              © {year} — Built with care and intention.
            </p>
          </div>
          <ul className="flex items-center gap-2.5" aria-label="Social links">
            {siteConfig.social.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.icon === "email" ? undefined : "_blank"}
                    rel={
                      link.icon === "email" ? undefined : "noopener noreferrer"
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted transition-all hover:border-accent/30 hover:text-accent"
                    aria-label={link.label}
                    data-cursor="hover"
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
