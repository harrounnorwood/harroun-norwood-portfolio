"use client";

import { stack } from "@/data/content";
import FadeUp from "./FadeUp";

// Map each tool to its category index for subtle color variation
const categoryColors = [
  // category 0: communication — neutral/default
  { pill: "", dot: "" },
  // category 1: productivity — warm amber tint
  {
    pill: "border-amber-200/60 bg-amber-50/60 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300",
    dot: "",
  },
  // category 2: AI tools — violet tint
  {
    pill: "border-violet-200/60 bg-violet-50/60 text-violet-900 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300",
    dot: "",
  },
  // category 3: technical — action tint
  {
    pill: "border-action/20 bg-actionSoft/60 text-action dark:border-action/20 dark:bg-dark-actionSoft dark:text-yellow-300",
    dot: "",
  },
];

// Build a flat list tagging each tool with its category index
const taggedTools = stack.flatMap((g, gi) => g.items.map((item) => ({ item, ci: gi })));
// Duplicate for seamless marquee
const row1 = [...taggedTools, ...taggedTools];
const row2 = [...[...taggedTools].reverse(), ...[...taggedTools].reverse()];

export default function Stack() {
  return (
    <section id="stack" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-content">
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            Stack
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          <h2 className="mb-4 font-display text-3xl font-bold text-ink dark:text-dark-ink md:text-4xl">
            Tools I reach for daily
          </h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="mb-10 text-base text-muted dark:text-dark-muted">
            Across communication, project management, AI research, and development.
          </p>
        </FadeUp>

        {/* Double infinite marquee */}
        <FadeUp delay={0.14}>
          <div className="marquee-track relative overflow-hidden rounded-2xl border border-canvasLine bg-surface py-4 dark:border-dark-line dark:bg-dark-surface">
            {/* Fade edge masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent dark:from-dark-surface" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent dark:from-dark-surface" />

            {/* Row 1 left to right */}
            <div className="flex animate-marquee gap-3 whitespace-nowrap pb-3">
              {row1.map(({ item, ci }, i) => (
                <span
                  key={`r1-${item}-${i}`}
                  className={`inline-flex shrink-0 items-center rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors duration-150 ${
                    categoryColors[ci]?.pill ||
                    "border-canvasLine bg-canvas text-ink dark:border-dark-line dark:bg-dark-canvas dark:text-dark-ink"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Row 2 right to left (reverse) */}
            <div className="flex animate-marquee-reverse gap-3 whitespace-nowrap">
              {row2.map(({ item, ci }, i) => (
                <span
                  key={`r2-${item}-${i}`}
                  className={`inline-flex shrink-0 items-center rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors duration-150 ${
                    categoryColors[ci]?.pill ||
                    "border-canvasLine bg-canvas text-ink dark:border-dark-line dark:bg-dark-canvas dark:text-dark-ink"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Category breakdown */}
        <div className="mt-10 flex flex-col gap-6">
          {stack.map((group, gi) => (
            <FadeUp key={group.category} delay={0.18 + gi * 0.06}>
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`cursor-default rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-150 hover:border-action/40 hover:bg-actionSoft dark:hover:border-action/30 dark:hover:bg-dark-actionSoft ${
                        categoryColors[gi]?.pill ||
                        "border-canvasLine bg-surface text-ink dark:border-dark-line dark:bg-dark-surface dark:text-dark-ink"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
