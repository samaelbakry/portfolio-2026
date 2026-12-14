"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { personal } from "@/data/cv";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Download, Layers, Sparkles } from "lucide-react";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 0%, var(--color-accent-soft), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-1/4 -z-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.4] dark:opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(var(--color-border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(60% 50% at 50% 20%, black, transparent 80%)",
        }}
      />

      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-text-muted shadow-xs backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              {!shouldReduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for frontend roles
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-bold tracking-tight leading-[1.06] text-text sm:text-5xl lg:text-6xl"
          >
            {personal.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-3.5 text-lg font-semibold tracking-tight text-accent sm:text-xl"
          >
            {personal.title} — {personal.tagline}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
          >
            {personal.summary}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <Button
              href="#projects"
              className="group/btn shadow-sm transition-all duration-200 hover:shadow-md"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </Button>
            <Button
              variant="secondary"
              href={`/${personal.resumeFileName}`}
              download
              className="group/dl transition-all duration-200"
            >
              Download CV
              <Download className="h-4 w-4 transition-transform duration-200 group-hover/dl:translate-y-0.5" />
            </Button>
          </motion.div>

          <motion.a
            variants={fadeUp}
            href="#about"
            className="group mt-12 inline-flex items-center gap-2 text-xs font-medium text-text-muted transition-colors hover:text-accent"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border/80 bg-surface/60 transition-colors group-hover:border-accent/50 group-hover:text-accent">
              <ArrowDown className="h-3 w-3 transition-transform group-hover:translate-y-0.5 motion-safe:animate-bounce" />
            </span>
            Scroll to explore
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative lg:col-span-5"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-accent/15 via-transparent to-accent/10 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-surface/85 p-6 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.12)] backdrop-blur-md sm:p-7">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />

            <div className="flex items-center justify-between border-b border-border/70 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
              </div>
              <span className="rounded-md bg-bg-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-text-muted">
                portfolio.config.ts
              </span>
            </div>

            <div className="mt-5 space-y-4 font-mono text-xs sm:text-sm">
              <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-bg-subtle/60 p-3.5">
                <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-muted">
                    Role
                  </p>
                  <p className="mt-0.5 font-sans text-sm font-semibold text-text">
                    {personal.title}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-bg-subtle/60 p-3.5">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-muted">
                    Focus
                  </p>
                  <p className="mt-0.5 font-sans text-sm leading-snug text-text-muted">
                    {personal.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-accent/25 bg-accent/5 px-4 py-3">
                <span className="flex items-center gap-2 font-sans text-xs font-medium text-text">
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  Status
                </span>
                <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}