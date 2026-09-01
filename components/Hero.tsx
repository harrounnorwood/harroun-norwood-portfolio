"use client";

import {
  ArrowDownRight,
  FileText,
  MapPin,
  Inbox,
  SlidersHorizontal,
  Send,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { heroStats, profile, workflowNodes } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

const workflowIconMap: Record<string, LucideIcon> = {
  Inbox,
  SlidersHorizontal,
  Send,
  Sparkles,
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 md:px-12 md:pb-32 md:pt-28">
      {/* Left glow blob */}
      <div className="hero-glow" aria-hidden="true" />
      {/* Right warm accent glow */}
      <div className="hero-glow-right" aria-hidden="true" />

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
              with a{" "}
              <span className="relative inline-block">
                <span className="relative z-10">technical edge.</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, delay: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
                  style={{ originX: 0, background: "rgba(252, 211, 77, 0.25)" }}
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
              {/* Primary CTA — solid, no gradient */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-action px-5 py-3 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(184,134,11,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a67c0f] hover:shadow-[0_6px_18px_rgba(184,134,11,0.38)] active:translate-y-0"
              >
                Get in touch
                <ArrowDownRight size={16} />
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-canvasLine bg-surface px-5 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-dark-line dark:bg-dark-surface dark:text-dark-ink"
              >
                <FileText size={16} />
                View Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.25, 0.8, 0.25, 1] }}
              className="mt-7 grid gap-3 sm:grid-cols-3"
            >
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-canvasLine bg-white/60 px-3 py-3 shadow-[0_6px_20px_rgba(15,23,42,0.02)] backdrop-blur-sm dark:border-dark-line dark:bg-dark-surface/80"
                >
                  <p className="font-display text-xl font-extrabold text-ink dark:text-dark-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted dark:text-dark-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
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
              className="group relative w-full max-w-[300px] rounded-2xl border border-canvasLine bg-surface p-4 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(252,211,77,0.08)] transition-shadow duration-300 dark:border-dark-line dark:bg-dark-surface dark:shadow-none"
            >
              {/* Image frame for hover reveal */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-canvasLine bg-[#11131a] sm:aspect-[4/5] dark:border-dark-line dark:bg-[#11131a]">
                {/* Default image fades out on hover */}
                <Image
                  src="/harroun-dark.jpg"
                  alt="Harroun Patilano Norwood"
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 768px) 300px, 300px"
                  priority
                  className="object-cover object-center transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-105"
                  style={{ objectPosition: "50% 18%" }}
                />
                {/* Hover image fades in on hover */}
                <Image
                  src="/harroun-light.jpg"
                  alt="Harroun Patilano Norwood alternate photo"
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 768px) 300px, 300px"
                  className="object-cover object-center opacity-0 scale-[1.05] transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:scale-100"
                  style={{ objectPosition: "50% 18%" }}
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

                {/* Status chip — matches navbar pill */}
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50/80 px-2.5 py-1 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-breathe absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                      Open for remote roles
                    </span>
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
          <div className="mb-6 flex items-center justify-between">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-action">
              How a typical task flows
            </p>
            <span className="hidden font-mono text-xs text-muted dark:text-dark-muted md:inline-block">
              End-to-End Execution
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflowNodes.map((node, i) => {
              const NodeIcon = workflowIconMap[node.icon];
              const isTrigger = node.tagType === "trigger";
              return (
                <motion.div
                  key={node.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.45 + i * 0.08, ease }}
                  whileHover={{ y: -2, boxShadow: "0 10px 24px 0 rgba(252,211,77,0.08)" }}
                  className="group flex h-full flex-col rounded-xl border border-canvasLine bg-surface p-5 transition-all duration-200 dark:border-dark-line dark:bg-dark-surface"
                >
                  {/* Top row: Icon + Step number */}
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors duration-200 ${
                        isTrigger
                          ? "bg-triggerSoft text-trigger dark:bg-dark-triggerSoft"
                          : "bg-actionSoft text-action dark:bg-dark-actionSoft"
                      }`}
                    >
                      {NodeIcon && <NodeIcon size={18} />}
                    </div>
                    <span className="font-mono text-xs font-bold text-muted/60 dark:text-dark-muted/60">
                      STEP {node.step}
                    </span>
                  </div>

                  {/* Tag badge */}
                  <div className="mb-2">
                    <span
                      className={`inline-block font-mono text-[10px] font-bold uppercase tracking-wider rounded px-2 py-0.5 ${
                        isTrigger
                          ? "bg-triggerSoft text-trigger dark:bg-dark-triggerSoft"
                          : "bg-actionSoft text-action dark:bg-dark-actionSoft"
                      }`}
                    >
                      {node.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold leading-snug text-ink dark:text-dark-ink">
                    {node.title}
                  </h3>

                  {/* Detail */}
                  <p className="mt-2 text-xs leading-relaxed text-muted dark:text-dark-muted">
                    {node.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
