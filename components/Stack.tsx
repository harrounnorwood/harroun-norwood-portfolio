"use client";

import { stack } from "@/data/content";
import FadeUp from "./FadeUp";

// Flatten all tools into one list for the marquee
const allTools = stack.flatMap((g) => g.items);

export default function Stack() {
  // Duplicate for seamless infinite loop
  const marqueeItems = [...allTools, ...allTools];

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
            Across communication, project management, automation, and
            development.
          </p>
        </FadeUp>

        {/* Infinite marquee */}
        <FadeUp delay={0.14}>
          <div className="marquee-track relative overflow-hidden rounded-2xl border border-canvasLine bg-surface py-5 dark:border-dark-line dark:bg-dark-surface">
            {/* Fade edge masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent dark:from-dark-surface" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent dark:from-dark-surface" />

            <div className="flex animate-marquee gap-3 whitespace-nowrap">
              {marqueeItems.map((item, i) => (
                <span
                  key={`${item}-${i}`}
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
