"use client";

import { about } from "@/data/content";
import FadeUp from "./FadeUp";
import { motion } from "framer-motion";

// Key stats that break up the wall of text and add visual weight
const stats = [
  { value: "500+", label: "OJT hours" },
  { value: "Cum Laude", label: "BSIT graduate" },
  { value: "GMT+8", label: "Baliwag, PH" },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-content">
        {/* Section label */}
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            About
          </p>
        </FadeUp>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
          {/* Left: copy */}
          <div>
            <FadeUp delay={0.05}>
              <h2 className="mb-6 font-display text-3xl font-bold leading-tight text-ink dark:text-dark-ink md:text-4xl">
                {about.heading}
              </h2>
            </FadeUp>

            {/* Pull-out stats row — breaks the wall of text visually */}
            <FadeUp delay={0.09}>
              <div className="mb-8 flex flex-wrap gap-6 border-y border-canvasLine py-5 dark:border-dark-line">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="font-display text-2xl font-extrabold text-ink dark:text-dark-ink">
                      {s.value}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </FadeUp>

            <div className="space-y-4">
              {about.paragraphs.map((p, i) => (
                <FadeUp key={i} delay={0.14 + i * 0.07}>
                  <p className="text-base leading-relaxed text-muted dark:text-dark-muted md:text-lg">
                    {p}
                  </p>
                </FadeUp>
              ))}
            </div>
          </div>

          {/* Right: at-a-glance cards */}
          <div className="flex flex-col gap-3 lg:mt-[3.5rem]">
            {about.highlights.map((h, i) => (
              <FadeUp key={h.label} delay={0.12 + i * 0.07}>
                <motion.div
                  whileHover={{ y: -1, boxShadow: "0 8px 20px 0 rgba(252,211,77,0.08)" }}
                  transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                  className="rounded-xl border border-canvasLine bg-surface px-5 py-4 dark:border-dark-line dark:bg-dark-surface"
                >
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                    {h.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink dark:text-dark-ink">{h.value}</p>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
