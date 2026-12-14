"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CopyButton } from "@/components/ui/CopyButton";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { personal } from "@/data/cv";
import Link from "next/link";

const contactLinks = [
  {
    icon: Mail,
    title: "Email",
    label: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: LinkedinIcon,
    title: "LinkedIn",
    label: personal.linkedin,
    href: personal.linkedinUrl,
  },
  {
    icon: GithubIcon,
    title: "GitHub",
    label: personal.github,
    href: personal.githubUrl,
  },
];

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />
  

      <Container className="relative">
        <SectionHeading
          eyebrow="Keep In Touch"
          title="Let's build something together"
          description="Open to frontend roles and freelance work — reach out however's easiest."
        />

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <FadeIn className="flex flex-col">
            <div>
              <p className="max-w-md text-sm leading-6 text-text-muted sm:text-base sm:leading-7">
                Have a project in mind, a role you&apos;d like to discuss, or
                just want to say hello? My inbox is always open.
              </p>
            </div>

            <div className="mt-6 space-y-3 sm:mt-8">
              {contactLinks.map(({ icon: Icon, title, label, href }) => (
                <div
                  key={label}
                  className="group relative flex min-w-0 items-center gap-2 overflow-hidden rounded-2xl border border-border/80 bg-surface/80 p-3 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface hover:shadow-[0_16px_32px_-16px_rgba(0,0,0,0.16)] sm:gap-3 sm:p-4"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <Link
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent transition-all duration-300 group-hover:scale-105 group-hover:border-accent/40 group-hover:bg-accent/15">
                      <Icon className="h-4 w-4" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                        {title}
                      </span>

                      <span className="mt-0.5 block truncate text-xs font-semibold text-text transition-colors group-hover:text-accent sm:text-sm">
                        {label}
                      </span>
                    </span>
                  </Link>

                  <ArrowUpRight className="hidden h-4 w-4 shrink-0 text-text-muted opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100 sm:block" />

                  {Icon === Mail && (
                    <div className="shrink-0">
                      <CopyButton value={personal.email} />
                    </div>
                  )}
                </div>
              ))}

              <div className="flex min-w-0 items-center gap-3.5 rounded-2xl border border-border/80 bg-surface/80 p-3 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] backdrop-blur-sm sm:p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent">
                  <MapPin className="h-4 w-4" />
                </span>

                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                    Based in
                  </p>

                  <p className="mt-0.5 truncate text-xs font-semibold text-text sm:text-sm">
                    {personal.location}
                    {personal.locationIsPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-2 sm:mt-auto sm:pt-10">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-text-muted shadow-xs backdrop-blur-sm">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Usually responds within 24–48 hours.
              </div>
            </div>
          </FadeIn>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border border-border/80 bg-surface/90 p-5 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.1)] backdrop-blur-md sm:p-7 lg:p-8"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
            />

            <div className="relative">
              <div className="mb-6 border-b border-border/70 pb-5 sm:mb-7">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Start a conversation
                </p>

                <h3 className="mt-2 text-xl font-bold tracking-tight text-text sm:text-2xl">
                  Tell me about your idea.
                </h3>
              </div>

              <div className="space-y-4 sm:space-y-5">
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-xs font-semibold tracking-wide text-text-muted"
                    >
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      onChange={() => {
                        if (status !== "idle" && status !== "sending") {
                          setStatus("idle");
                        }
                      }}
                      className="w-full rounded-xl border border-border/80 bg-bg/80 px-4 py-3 text-sm text-text outline-none transition-all duration-200 placeholder:text-text-muted/55 hover:border-border focus:border-accent focus:bg-bg focus:ring-4 focus:ring-accent/10"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-xs font-semibold tracking-wide text-text-muted"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      onChange={() => {
                        if (status !== "idle" && status !== "sending") {
                          setStatus("idle");
                        }
                      }}
                      className="w-full rounded-xl border border-border/80 bg-bg/80 px-4 py-3 text-sm text-text outline-none transition-all duration-200 placeholder:text-text-muted/55 hover:border-border focus:border-accent focus:bg-bg focus:ring-4 focus:ring-accent/10"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold tracking-wide text-text-muted"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    onChange={() => {
                      if (status !== "idle" && status !== "sending") {
                        setStatus("idle");
                      }
                    }}
                    className="w-full resize-none rounded-xl border border-border/80 bg-bg/80 px-4 py-3 text-sm leading-6 text-text outline-none transition-all duration-200 placeholder:text-text-muted/55 hover:border-border focus:border-accent focus:bg-bg focus:ring-4 focus:ring-accent/10 sm:rows-6"
                    placeholder="Tell me a bit about the role or project…"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="group w-full py-3 font-semibold shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.99]"
                >
                  {status === "sending" ? (
                    <>
                      Sending…
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : status === "sent" ? (
                    <>
                      Message sent
                      <CheckCircle2 className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </>
                  )}
                </Button>
              </div>

              {status === "sent" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-2.5 rounded-xl border border-accent/25 bg-accent/10 px-4 py-3 text-xs font-medium text-accent sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Thanks — your message is in. I&apos;ll reply soon.</span>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-500 sm:text-sm"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>
                    Something went wrong. Try again, or email me directly.
                  </span>
                </motion.div>
              )}
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}