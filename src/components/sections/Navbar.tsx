"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { personal } from "@/data/cv";

const links = [
  { href: "#about", label: "About", number: "01" },
  { href: "#skills", label: "Skills", number: "02" },
  { href: "#projects", label: "Projects", number: "03" },
  { href: "#experience", label: "Experience", number: "04" },
  { href: "#contact", label: "Contact", number: "05" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [hoveredHash, setHoveredHash] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 180;
      let currentSection = "";

      for (const link of links) {
        const section = document.querySelector(link.href);
        if (section instanceof HTMLElement) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = link.href;
          }
        }
      }

      if (window.scrollY < 160) {
        currentSection = "";
      }

      setActiveHash(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "pt-3" : "pt-5"
      }`}
    >
      <Container>
        <div
          className={`relative flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "rounded-2xl border border-border/80 bg-bg/85 px-3 py-2 shadow-[0_16px_45px_-25px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:px-4"
              : "px-0"
          }`}
        >
          {scrolled && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent"
            />
          )}

          <Link
            href="#top"
            className="group flex items-center gap-2.5"
            onClick={() => {
              setOpen(false);
              setActiveHash("");
            }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border/80 bg-surface/90 font-mono text-xs font-bold text-accent shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-accent/50 group-hover:bg-accent/10">
              {personal.firstName?.charAt(0)}
            </span>

        
          </Link>

          <nav
            onMouseLeave={() => setHoveredHash(null)}
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full border border-border/80 bg-surface/85 p-1 shadow-[0_4px_20px_-6px_rgba(0,0,0,0.08)] backdrop-blur-md lg:flex"
          >
            {links.map((link) => {
              const isActive = activeHash === link.href;
              const isHighlighted =
                hoveredHash === link.href || (!hoveredHash && isActive);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHash(link.href)}
                  onClick={() => setActiveHash(link.href)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-text"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className={`absolute inset-0 rounded-full ${
                        isActive
                          ? "border border-accent/30 bg-accent/10"
                          : "bg-bg-subtle"
                      }`}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && (
                      <span className="h-1 w-1 rounded-full bg-accent" />
                    )}
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            <Link
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-black shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-[0_12px_28px_var(--color-accent-soft)] active:scale-[0.98] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-surface/90 text-text transition-all duration-300 hover:border-accent/40 hover:bg-accent/10 hover:text-accent lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 top-0 -z-10 bg-black/30 backdrop-blur-sm lg:hidden"
                onClick={() => setOpen(false)}
              />

              <motion.div
                initial={{
                  opacity: 0,
                  y: -12,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -12,
                  scale: 0.98,
                }}
                transition={{
                  duration: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute left-3 right-3 top-[calc(100%+0.75rem)] overflow-hidden rounded-3xl border border-border/80 bg-surface/95 p-3 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:left-5 sm:right-5 lg:hidden"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent"
                />

                <div className="grid gap-1">
                  {links.map((link, index) => {
                    const isActive = activeHash === link.href;

                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.04,
                          duration: 0.25,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => {
                            setActiveHash(link.href);
                            setOpen(false);
                          }}
                          className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 transition-colors duration-200 ${
                            isActive
                              ? "border border-accent/25 bg-accent/10"
                              : "hover:bg-bg-subtle"
                          }`}
                        >
                          <div className="flex items-center gap-4">
                            <span
                              className={`font-mono text-[10px] ${
                                isActive ? "text-accent" : "text-text-muted"
                              }`}
                            >
                              {link.number}
                            </span>

                            <span
                              className={`text-sm font-medium transition-colors ${
                                isActive
                                  ? "font-semibold text-accent"
                                  : "text-text group-hover:text-accent"
                              }`}
                            >
                              {link.label}
                            </span>
                          </div>

                          <ArrowUpRight
                            className={`h-4 w-4 transition-all duration-300 ${
                              isActive
                                ? "text-accent opacity-100"
                                : "text-text-muted opacity-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                            }`}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 border-t border-border/70 px-3 pt-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-text-muted">
                      Theme
                    </span>
                    <ThemeToggle />
                  </div>

                  <Link
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-xs font-semibold text-black transition-colors hover:bg-accent-dark sm:hidden"
                  >
                    Let&apos;s talk
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}