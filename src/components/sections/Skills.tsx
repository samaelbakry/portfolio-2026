"use client";

import { motion } from "framer-motion";
import {
  Braces,
  Layers3,
  Smartphone,
  Sparkles,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBar } from "@/components/ui/SkillBar";
import { skillCategories } from "@/data/cv";
import {
  staggerContainer,
  fadeUp,
  viewportOnce,
} from "@/lib/motion";

const categoryIcons = [Braces, Layers3, Smartphone];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-24 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl sm:top-32 sm:h-96 sm:w-96"
      />
  
      <Container className="relative">
        <SectionHeading
          eyebrow="Skills"
          title="What I build with"
          description="Grouped the way I actually reach for them — from markup to mobile."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
        >
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];

            return (
              <motion.div
                key={category.id}
                variants={fadeUp}
                whileTap={{ scale: 0.985 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/80 bg-surface/90 p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] backdrop-blur-sm transition-all duration-300 ease-out active:border-accent/40 active:bg-accent/[0.02] active:shadow-[0_12px_30px_-20px_rgba(0,0,0,0.2)] sm:p-7 md:hover:-translate-y-1.5 md:hover:border-accent/40 md:hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.16)] dark:md:hover:shadow-black/35"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-500 group-active:opacity-100 md:group-hover:opacity-100"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-active:opacity-100 md:group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border/80 bg-bg/90 text-accent shadow-xs transition-all duration-300 group-active:border-accent/40 group-active:bg-accent/10 md:group-hover:border-accent/40 md:group-hover:bg-accent/10">
                    <Icon className="h-5 w-5 transition-transform duration-300 group-active:scale-105 md:group-hover:scale-110" />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-border/70 bg-bg-subtle/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-text-muted">
                      {category.items.length} tools
                    </span>
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                <div className="relative mt-5 border-b border-border/70 pb-4 sm:mt-6">
                  <h3 className="text-lg font-bold tracking-tight text-text transition-colors duration-200 group-hover:text-accent">
                    {category.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                    {category.description}
                  </p>
                </div>

                <div className="relative mt-5 flex-1 space-y-4 sm:mt-6">
                  {category.items.map((item) => (
                    <SkillBar key={item.name} item={item} />
                  ))}
                </div>

                <div
                  aria-hidden
                  className="absolute bottom-0 left-6 right-6 h-px origin-left scale-x-0 bg-gradient-to-r from-accent/70 via-accent/40 to-transparent transition-transform duration-500 group-active:scale-x-100 sm:left-7 sm:right-7 md:group-hover:scale-x-100"
                />
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex justify-center sm:mt-12"
        >
          <div className="inline-flex max-w-xl items-start gap-2.5 rounded-2xl border border-border/80 bg-surface/80 px-4 py-2.5 text-center shadow-xs backdrop-blur-sm sm:items-center sm:rounded-full sm:px-5">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent sm:mt-0" />

            <p className="text-xs leading-5 text-text-muted">
              Tools change. The goal stays the same — building thoughtful,
              maintainable experiences.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}