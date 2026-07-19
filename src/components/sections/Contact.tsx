"use client";

import {
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/ui/Icons";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site-config";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (form: FormData) => {
    const next: Record<string, string> = {};
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();

    if (!name) next.name = "Name is required";
    if (!email) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter a valid email";
    if (!message) next.message = "Message is required";
    else if (message.length < 10)
      next.message = "Message should be at least 10 characters";

    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const name = String(form.get("name"));
    const email = String(form.get("email"));
    const message = String(form.get("message"));
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT;

    setStatus("sending");

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error("Failed");
        setStatus("sent");
        formEl.reset();
      } else {
        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\n${message}`,
        );
        window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
        setStatus("sent");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-accent/40 focus:bg-white/[0.05]";

  return (
    <section
      id="contact"
      className="section-padding relative"
      aria-labelledby="contact-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container-narrow">
        <SectionHeading
          label="Contact"
          title="Let's work together"
          description="Open to collaborations, full-time roles, and interesting product challenges."
          id="contact-heading"
          align="center"
          className="mx-auto"
        />

        <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-3"
          >
            <GlassCard className="p-6" strong>
              <p className="font-display text-lg font-semibold tracking-tight">
                Prefer a direct channel?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                LinkedIn is the fastest way to reach me. GitHub shows what I&apos;m
                building. Email works for longer notes.
              </p>
            </GlassCard>

            <MagneticButton
              href={siteConfig.linkedinUrl}
              external
              className="w-full"
            >
              <LinkedInIcon />
              Connect on LinkedIn
            </MagneticButton>
            <MagneticButton
              href={`https://github.com/${siteConfig.githubUsername}`}
              external
              variant="secondary"
              className="w-full"
            >
              <GitHubIcon />
              Follow on GitHub
            </MagneticButton>
            <MagneticButton
              href={`mailto:${siteConfig.email}`}
              variant="ghost"
              className="w-full"
            >
              <EmailIcon />
              Send an email
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="p-6 sm:p-8" strong gradient>
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium tracking-wide text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className={inputClass}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 text-xs text-danger"
                      role="alert"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium tracking-wide text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={inputClass}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs text-danger"
                      role="alert"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium tracking-wide text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell me about the opportunity or idea…"
                    className={`${inputClass} resize-y`}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs text-danger"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </MagneticButton>

                {status === "sent" && (
                  <p className="text-center text-sm text-success" role="status">
                    Thanks — your message is ready to go.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-center text-sm text-danger" role="alert">
                    Something went wrong. Please email me directly.
                  </p>
                )}
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
