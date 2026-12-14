"use client";

import { fadeUp } from "@/lib/motion";
import type { TimelineEntry } from "@/types";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  GraduationCap,
  Plus,
} from "lucide-react";

const iconByType: Record<
  TimelineEntry["type"],
  React.ComponentType<{ className?: string }>
> = {
  education: GraduationCap,
  certification: Award,
  training: BookOpen,
  experience: Briefcase,
  placeholder: Plus,
};

const labelByType: Record<TimelineEntry["type"], string> = {
  education: "Education",
  certification: "Certification",
  training: "Training",
  experience: "Experience",
  placeholder: "Upcoming",
};

export function TimelineItem({
  entry,
  isLast,
}: {
  entry: TimelineEntry;
  isLast: boolean;
}) {
  const Icon = iconByType[entry.type];
  const typeLabel = labelByType[entry.type];
  const isPlaceholder = entry.type === "placeholder";

  return (
    <motion.div
      variants={fadeUp}
      className={`group relative flex gap-5 sm:gap-7 ${
        isLast ? "pb-2" : "pb-8 sm:pb-10"
      }`}
    >
      <div className="relative flex w-10 shrink-0 flex-col items-center">
        <motion.span
          whileHover={{ scale: 1.08 }}
          transition={{ type: "spring", stiffness: 360, damping: 24 }}
          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-2xl border shadow-[0_0_0_6px_var(--color-bg)] transition-all duration-300 ${
            isPlaceholder
              ? "border-dashed border-border bg-surface/80 text-text-muted group-hover:border-accent/50 group-hover:text-accent"
              : "border-accent/30 bg-surface text-accent group-hover:border-accent/60 group-hover:bg-accent/15 group-hover:shadow-[0_0_24px_var(--color-accent-soft),0_0_0_6px_var(--color-bg)]"
          }`}
        >
          <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
        </motion.span>

        {!isLast && (
          <span
            aria-hidden
            className="mt-2 w-px flex-1 bg-gradient-to-b from-accent/40 via-border/80 to-border/30 transition-colors duration-300 group-hover:from-accent/70"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div
          className={`relative overflow-hidden rounded-3xl border p-5 transition-all duration-300 sm:p-6 ${
            isPlaceholder
              ? "border-dashed border-border/80 bg-surface/40 hover:border-accent/40 hover:bg-surface/70"
              : "border-border/70 bg-surface/70 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] backdrop-blur-sm hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface/95 hover:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.12)]"
          }`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-bg-subtle/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-muted transition-colors group-hover:border-accent/30 group-hover:text-accent">
              {typeLabel}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wide text-accent">
              <Calendar className="h-3 w-3" />
              {entry.period}
            </span>
          </div>

          <h3 className="mt-3.5 text-lg font-bold tracking-tight text-text transition-colors duration-200 group-hover:text-accent sm:text-xl">
            {entry.title}
          </h3>

          <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-text-muted">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-accent/80" />
            <span>{entry.organization}</span>
          </p>

          <p className="mt-4 max-w-2xl border-t border-border/60 pt-3.5 text-sm leading-relaxed text-text-muted">
            {entry.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}