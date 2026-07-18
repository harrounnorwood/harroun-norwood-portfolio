"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/data/content";
import FadeUp from "./FadeUp";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-content">
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            Projects
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          <h2 className="mb-12 font-display text-3xl font-bold text-ink dark:text-dark-ink md:text-4xl">
            Things I&apos;ve built
          </h2>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((proj, i) => (
            <FadeUp key={proj.title} delay={0.08 + i * 0.07}>
              <motion.div
                whileHover={{ y: -2, boxShadow: "0 10px 24px 0 rgba(76,95,213,0.08)" }}
                transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                className="group flex h-full flex-col rounded-xl border border-canvasLine bg-surface p-5 dark:border-dark-line dark:bg-dark-surface"
              >
                <h3 className="mb-2 text-base font-bold text-ink dark:text-dark-ink">{proj.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-muted dark:text-dark-muted">
                  {proj.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-canvas px-2 py-1 font-mono text-[11px] text-muted dark:bg-dark-canvas dark:text-dark-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {proj.link ? (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-action hover:underline"
                  >
                    View project <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-muted/60 dark:text-dark-muted/60">
                    {proj.linkLabel}
                  </span>
                )}
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
