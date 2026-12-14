"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";

import { fadeUp } from "@/lib/motion";
import { Badge } from "./Badge";
import { GithubIcon } from "./BrandIcons";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const technologies = project.technologies ?? [];
  const features = project.features ?? [];
  const challenges = project.challenges ?? [];

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/80 bg-surface/90 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.06)] backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:shadow-[0_28px_56px_-16px_rgba(0,0,0,0.18)]"
    >
      <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden bg-bg-subtle">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={false}
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface via-surface/10 to-transparent opacity-80" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 pt-3">
        <div className="h-[64px] shrink-0 overflow-hidden">
          <h3 className="truncate text-xl font-bold tracking-tight text-text transition-colors duration-200 group-hover:text-accent">
            {project.title}
          </h3>

          <p className="mt-1 line-clamp-2 text-sm font-medium leading-5 text-accent/90">
            {project.tagline}
          </p>
        </div>

        <div className="h-[88px] shrink-0 overflow-hidden">
          <p className="line-clamp-4 text-sm leading-[1.6] text-text-muted">
            {project.description}
          </p>
        </div>

        <div className="h-[76px] shrink-0 overflow-hidden">
          {technologies.length > 0 && (
            <div className="flex flex-wrap content-start gap-1.5">
              {technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          )}
        </div>

        <div className="h-[156px] shrink-0 overflow-hidden border-t border-border/70 pt-4">
          {features.length > 0 && (
            <div>
              <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <Sparkles className="h-3 w-3 text-accent" />
                Key Features
              </p>

              <ul className="space-y-2 text-xs leading-relaxed text-text-muted">
                {features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                    <span className="line-clamp-2">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="h-[142px] shrink-0 overflow-hidden rounded-xl border border-border/50 bg-bg-subtle/60 p-3">
          {challenges.length > 0 && (
            <div>
              <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <CheckCircle2 className="h-3 w-3 text-accent" />
                Challenges Solved
              </p>

              <ul className="space-y-2 text-xs leading-relaxed text-text-muted">
                {challenges.slice(0, 2).map((challenge) => (
                  <li key={challenge} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80" />
                    <span className="line-clamp-2">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-auto flex shrink-0 gap-3 pt-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`View source code for ${project.title} on GitHub`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-bg-subtle/40 px-3.5 py-2.5 text-xs font-semibold text-text transition-all duration-200 hover:border-accent/60 hover:bg-accent/5 hover:text-accent active:scale-[0.98]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`View live demo for ${project.title}`}
              className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-accent px-3.5 py-2.5 text-xs font-semibold text-black shadow-sm transition-all duration-200 hover:bg-accent-dark hover:shadow-md active:scale-[0.98]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
          ) : (
            <span
              title="Add a live demo link in src/data/cv.ts"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-border/50 bg-bg-subtle/60 px-3.5 py-2.5 text-xs font-medium text-text-muted/80 select-none"
            >
              Live Demo Soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
