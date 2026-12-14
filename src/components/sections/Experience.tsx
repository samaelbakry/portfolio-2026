"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { timeline } from "@/data/cv";
import { staggerContainer, viewportOnce } from "@/lib/motion";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 50%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-32 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="Experience"
          title="Education, training & certifications"
          description="Ordered from where I started to where I'm headed next."
        />

        <div ref={timelineRef} className="relative mt-14 max-w-3xl">
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-8 left-[15px] top-3 hidden w-px bg-border/60 sm:block"
          >
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: "top" }}
              className="h-full w-full bg-linear-to-b from-accent via-accent/80 to-transparent"
            />
          </div>

          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative space-y-2"
          >
            {timeline.map((entry, i) => (
              <TimelineItem
                key={entry.id}
                entry={entry}
                isLast={i === timeline.length - 1}
              />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}