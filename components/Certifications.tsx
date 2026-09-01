"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { certifications } from "@/data/content";
import FadeUp from "./FadeUp";

export default function Certifications() {
  if (!certifications.length) return null;

  return (
    <section className="border-t border-canvasLine px-6 py-16 dark:border-dark-line md:px-12 md:py-20">
      <div className="mx-auto max-w-content">
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            Certifications
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          <h2 className="mb-8 font-display text-2xl font-bold text-ink dark:text-dark-ink md:text-3xl">
            Credentials &amp; training
          </h2>
        </FadeUp>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {certifications.map((cert, i) => {
            const Tag = cert.link ? motion.a : motion.div;
            const linkProps = cert.link
              ? {
                  href: cert.link,
                  target: "_blank" as const,
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <FadeUp key={cert.title} delay={0.08 + i * 0.06}>
                <Tag
                  {...linkProps}
                  whileHover={{ y: -1, boxShadow: "0 8px 20px 0 rgba(252,211,77,0.08)" }}
                  transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                  className={`group flex items-start gap-4 rounded-xl border bg-surface px-5 py-4 dark:bg-dark-surface sm:max-w-sm ${
                    cert.link
                      ? "cursor-pointer border-canvasLine transition-colors duration-200 hover:border-action/40 dark:border-dark-line dark:hover:border-action/40"
                      : "border-canvasLine dark:border-dark-line"
                  }`}
                >
                  {/* Left: colored year block instead of generic checkmark icon */}
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-actionSoft dark:bg-dark-actionSoft">
                    <span className="font-mono text-[10px] font-bold leading-none text-action">
                      {cert.date.split(" ").pop()}
                    </span>
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold leading-snug text-ink dark:text-dark-ink">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted dark:text-dark-muted">
                      {cert.issuer}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted/70 dark:text-dark-muted/70">
                      {cert.date}
                    </p>
                    {cert.link && (
                      <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-action">
                        View credential <ExternalLink size={11} />
                      </span>
                    )}
                  </div>
                </Tag>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
