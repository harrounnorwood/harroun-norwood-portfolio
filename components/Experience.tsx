"use client";

import { GraduationCap, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { experience } from "@/data/content";
import FadeUp from "./FadeUp";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-canvasLine bg-surface px-6 py-20 dark:border-dark-line dark:bg-dark-surface md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-content">
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            Experience
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          {/* More specific heading — not just "Background" */}
          <h2 className="mb-2 font-display text-3xl font-bold text-ink dark:text-dark-ink md:text-4xl">
            Where I&apos;ve worked and studied
          </h2>
        </FadeUp>
        <FadeUp delay={0.08}>
          <p className="mb-12 text-base text-muted dark:text-dark-muted">
            Government internship, full-stack capstone projects, and a CS degree with honors.
          </p>
        </FadeUp>

        <div className="relative">
          {/* Vertical rail fades out at bottom */}
          <div className="absolute left-5 top-0 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-canvasLine via-canvasLine to-transparent dark:from-dark-line dark:via-dark-line" />

          <ol className="flex flex-col gap-8">
            {experience.map((item, i) => (
              <FadeUp key={item.title} delay={0.08 + i * 0.07}>
                <li className="relative flex gap-6 md:gap-8">
                  {/* Icon */}
                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-canvasLine transition-colors duration-200 dark:border-dark-line ${
                      item.type === "education"
                        ? "bg-actionSoft dark:bg-dark-actionSoft"
                        : "bg-surface dark:bg-dark-surface"
                    }`}
                  >
                    {item.type === "education" ? (
                      <GraduationCap size={16} className="text-action" />
                    ) : (
                      <Briefcase size={16} className="text-muted dark:text-dark-muted" />
                    )}
                  </div>

                  {/* Content */}
                  <motion.div
                    className="flex-1 pb-2 cursor-default"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                  >
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-ink dark:text-dark-ink md:text-base">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-sm font-medium text-action">
                      {item.org}
                    </span>
                    <p className="mb-2 mt-0.5 font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                      {item.period}
                    </p>
                    <p className="text-sm leading-relaxed text-muted dark:text-dark-muted">
                      {item.description}
                    </p>
                  </motion.div>
                </li>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
