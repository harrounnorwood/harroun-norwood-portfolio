"use client";

import { ArrowUpRight, WifiOff } from "lucide-react";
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
          <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl font-bold text-ink dark:text-dark-ink md:text-4xl">
              Things I&apos;ve built
            </h2>
            <span className="font-mono text-xs text-muted dark:text-dark-muted">
              Capstone &amp; academic projects
            </span>
          </div>
        </FadeUp>

        <div className="flex flex-col gap-5">
          {projects.map((proj, i) => (
            <FadeUp key={proj.title} delay={0.08 + i * 0.07}>
              <motion.div
                whileHover={{ y: -2, boxShadow: "0 10px 24px 0 rgba(252,211,77,0.08)" }}
                transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                className="group rounded-xl border border-canvasLine bg-surface p-6 dark:border-dark-line dark:bg-dark-surface md:p-7"
              >
                {/* Top row: title + status */}
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-ink dark:text-dark-ink md:text-lg">
                      {proj.title}
                    </h3>
                    {/* Role context — humanizes the card */}
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-action">
                      Back End Programmer
                    </p>
                  </div>
                  {proj.status === "offline" && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-muted/20 bg-muted/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted/70 dark:border-dark-muted/20 dark:bg-dark-muted/10 dark:text-dark-muted/60">
                      <WifiOff size={10} />
                      Offline
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mb-5 max-w-2xl text-sm leading-relaxed text-muted dark:text-dark-muted md:text-base">
                  {proj.description}
                </p>

                {/* Bottom row: tags + link */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap gap-1.5">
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
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-action hover:underline"
                    >
                      View project <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted/50 dark:text-dark-muted/50">
                      {proj.linkLabel}
                    </span>
                  )}
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
