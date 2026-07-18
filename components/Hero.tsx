"use client";

import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { profile, workflowNodes } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28">
      {/* Animated glow blob */}
      <div className="hero-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-content">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:items-center">
          {/* Left: Content */}
          <div>
            {/* Top label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-canvasLine bg-surface px-3 py-1.5 dark:border-dark-line dark:bg-dark-surface"
            >
              <MapPin size={12} className="text-action" />
              <span className="font-mono text-xs text-muted dark:text-dark-muted">{profile.location}</span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 0.8, 0.25, 1] }}
              className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink dark:text-dark-ink sm:text-5xl md:text-6xl lg:text-[4.2rem]"
            >
              Executive assistant
              <br />
              who{" "}
              <span className="relative inline-block">
                <span className="relative z-10">writes the bot.</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, delay: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
                  style={{ originX: 0, background: "rgba(255, 107, 74, 0.25)" }}
                  className="absolute bottom-1 left-0 -z-10 h-3 w-full rounded-sm"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.25, 0.8, 0.25, 1] }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-muted dark:text-dark-muted md:text-xl"
            >
              {profile.tagline}
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.25, 0.8, 0.25, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-canvas transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-md active:translate-y-0 dark:bg-dark-ink dark:text-dark-canvas"
              >
                Let&apos;s work together
                <ArrowDownRight size={16} />
              </a>
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-canvasLine bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-dark-line dark:bg-dark-surface dark:text-dark-ink"
              >
                <Download size={16} />
                Download CV
              </a>
            </motion.div>
          </div>

          {/* Right: Profile Card */}
          <div className="flex justify-center lg:justify-end">
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 30, scale: 0.95 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{
                opacity: { duration: 0.6, delay: 0.25 },
                scale: { duration: 0.6, delay: 0.25 },
                y: { duration: 0.5, ease: [0.25, 0.8, 0.25, 1], delay: 0.18 }
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className="group relative w-full max-w-[300px] rounded-2xl border border-canvasLine bg-surface p-4 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(76,95,213,0.08)] transition-shadow duration-300 dark:border-dark-line dark:bg-dark-surface dark:shadow-none"
            >
              {/* Image Frame — hover card to reveal second photo */}
              <div className="relative aspect-square overflow-hidden rounded-xl border border-canvasLine dark:border-dark-line">
                {/* Default image — fades out on card hover */}
                <Image
                  src="/harroun-dark.jpg"
                  alt="Harroun Patilano Norwood"
                  fill
                  sizes="(max-width: 768px) 300px, 300px"
                  priority
                  className="object-cover transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-105"
                />
                {/* Hover image — fades in on card hover */}
                <Image
                  src="/harroun-light.jpg"
                  alt="Harroun Patilano Norwood — alternate"
                  fill
                  sizes="(max-width: 768px) 300px, 300px"
                  className="object-cover opacity-0 scale-[1.05] transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:scale-100"
                />
              </div>

              {/* Identity & Status */}
              <div className="mt-4">
                <p className="font-display text-base font-extrabold leading-tight text-ink dark:text-dark-ink">
                  Harroun Patilano Norwood
                </p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-action uppercase tracking-wider">
                  Executive Assistant
                </p>
                
                {/* Active indicator */}
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-action/15 bg-actionSoft/40 px-3 py-1.5 dark:border-action/20 dark:bg-dark-actionSoft/40">
                  <span className="inline-flex h-2 w-2 rounded-full bg-action" />
                  <span className="font-mono text-[10px] font-medium tracking-wider text-action uppercase">
                    Open for remote roles
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Workflow diagram */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: [0.25, 0.8, 0.25, 1] }}
          className="mt-16 md:mt-20"
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted dark:text-dark-muted">
            How a typical task flows
          </p>

          {/* Desktop: horizontal */}
          <div className="hidden items-center gap-0 md:flex">
            {workflowNodes.map((node, i) => (
              <div key={node.title} className="flex flex-1 items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.55 + i * 0.1, ease }}
                  className={`flex-1 rounded-xl border px-4 py-4 transition-shadow duration-200 hover:shadow-md ${
                    node.tagType === "trigger"
                      ? "border-trigger/30 bg-triggerSoft dark:border-trigger/20 dark:bg-dark-triggerSoft"
                      : "border-action/20 bg-actionSoft dark:border-action/20 dark:bg-dark-actionSoft"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-medium uppercase tracking-widest ${
                      node.tagType === "trigger" ? "text-trigger" : "text-action"
                    }`}
                  >
                    {node.tag}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-snug text-ink dark:text-dark-ink">
                    {node.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted dark:text-dark-muted">
                    {node.detail}
                  </p>
                </motion.div>

                {i < workflowNodes.length - 1 && (
                  <div className="flow-line-h mx-2 w-10 shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Mobile: vertical */}
          <div className="flex flex-col items-center gap-0 md:hidden">
            {workflowNodes.map((node, i) => (
              <div key={node.title} className="flex w-full flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.55 + i * 0.08, ease }}
                  className={`w-full rounded-xl border px-4 py-4 ${
                    node.tagType === "trigger"
                      ? "border-trigger/30 bg-triggerSoft dark:border-trigger/20 dark:bg-dark-triggerSoft"
                      : "border-action/20 bg-actionSoft dark:border-action/20 dark:bg-dark-actionSoft"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] font-medium uppercase tracking-widest ${
                      node.tagType === "trigger" ? "text-trigger" : "text-action"
                    }`}
                  >
                    {node.tag}
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-snug text-ink dark:text-dark-ink">
                    {node.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted dark:text-dark-muted">
                    {node.detail}
                  </p>
                </motion.div>

                {i < workflowNodes.length - 1 && (
                  <div className="flow-line-v my-1 h-8 w-0" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
