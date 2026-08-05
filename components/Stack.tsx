"use client";

import { stack } from "@/data/content";
import FadeUp from "./FadeUp";

// Split tools into two rows for double marquee
const allTools = stack.flatMap((g) => g.items);
// Row 1: first half-ish tools, Row 2: rest — both duplicated for seamless loop
const row1Tools = [...allTools, ...allTools];
const row2Tools = [...[...allTools].reverse(), ...[...allTools].reverse()];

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

            {/* Row 1 — left to right */}
            <div className="flex animate-marquee gap-3 whitespace-nowrap pb-3">
              {row1Tools.map((item, i) => (
                <span
                  key={`r1-${item}-${i}`}
                  className="inline-flex shrink-0 items-center rounded-full border border-canvasLine bg-canvas px-4 py-2 font-mono text-xs font-medium text-ink dark:border-dark-line dark:bg-dark-canvas dark:text-dark-ink"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Row 2 — right to left (reverse) */}
            <div className="flex animate-marquee-reverse gap-3 whitespace-nowrap">
              {row2Tools.map((item, i) => (
                <span
                  key={`r2-${item}-${i}`}
                  className="inline-flex shrink-0 items-center rounded-full border border-canvasLine bg-canvas px-4 py-2 font-mono text-xs font-medium text-ink dark:border-dark-line dark:bg-dark-canvas dark:text-dark-ink"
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
                      className="cursor-default rounded-md border border-canvasLine bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink transition-colors duration-150 hover:border-action/40 hover:bg-actionSoft dark:border-dark-line dark:bg-dark-surface dark:text-dark-ink dark:hover:border-action/30 dark:hover:bg-dark-actionSoft"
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
