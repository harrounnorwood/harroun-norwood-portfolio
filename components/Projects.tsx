"use client";

import { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { ArrowUpRight, WifiOff, Sparkles, Calendar, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/data/content";
import FadeUp from "./FadeUp";

const CalendarCaseStudyModal = dynamic(() => import("./CalendarCaseStudyModal"));

export default function Projects() {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  const featuredProject = projects.find((p) => p.isCaseStudy);
  const otherProjects = projects.filter((p) => !p.isCaseStudy);

  return (
    <section id="projects" className="px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-content">
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            Projects &amp; Case Studies
          </p>
        </FadeUp>
        <FadeUp delay={0.05}>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl font-bold text-ink dark:text-dark-ink md:text-4xl">
              Featured Work
            </h2>
            <span className="font-mono text-xs text-muted dark:text-dark-muted">
              Executive support case studies &amp; technical projects
            </span>
          </div>
        </FadeUp>

        <div className="flex flex-col gap-8">
          {/* FEATURED EXECUTIVE CALENDAR CASE STUDY CARD */}
          {featuredProject && (
            <FadeUp delay={0.08}>
              <motion.div
                whileHover={{ y: -3, boxShadow: "0 16px 32px 0 rgba(184, 134, 11, 0.12)" }}
                transition={{ duration: 0.22, ease: [0.25, 0.8, 0.25, 1] }}
                onClick={() => setIsCaseStudyOpen(true)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-action/30 bg-surface shadow-sm transition-all hover:border-action/60 dark:border-action/25 dark:bg-dark-surface dark:hover:border-action/50"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Thumbnail Preview with subtle zoom */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-canvasLine bg-black/90 dark:border-dark-line lg:col-span-5 lg:aspect-auto lg:border-b-0 lg:border-r">
                    <Image
                      src={featuredProject.thumbnail || "/calendar_weekly.png"}
                      alt={featuredProject.title}
                      fill
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 420px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-70 transition-opacity group-hover:opacity-40" />

                    {/* Overlay badge on thumbnail */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      <Calendar size={11} className="text-action" />
                      Executive Support System
                    </div>
                  </div>

                  {/* Right: Project Details */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      {/* Top Badges Row */}
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-action/40 bg-actionSoft px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-action dark:border-action/30 dark:bg-dark-actionSoft">
                          <Sparkles size={11} />
                          {featuredProject.category}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-widest text-action">
                          {featuredProject.role}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-action dark:text-dark-ink md:text-2xl">
                        {featuredProject.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-muted dark:text-dark-muted md:text-base">
                        {featuredProject.description}
                      </p>

                      {/* Technology / Tools highlight */}
                      <div className="mt-4 border-l-2 border-action/40 pl-3 dark:border-action/30">
                        <p className="font-mono text-xs text-muted dark:text-dark-muted">
                          {featuredProject.toolsText}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Row: Tags & CTA */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-canvasLine pt-4 dark:border-dark-line">
                      <div className="flex flex-wrap gap-1.5">
                        {featuredProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted dark:bg-dark-canvas dark:text-dark-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsCaseStudyOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-action px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white shadow transition-transform hover:-translate-y-0.5 hover:bg-action/90"
                      >
                        View Case Study <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </FadeUp>
          )}

          {/* ACADEMIC & TECHNICAL PROJECTS */}
          <div className="grid gap-5">
            {otherProjects.map((proj, i) => (
              <FadeUp key={proj.title} delay={0.12 + i * 0.07}>
                <motion.div
                  whileHover={{ y: -2, boxShadow: "0 10px 24px 0 rgba(252,211,77,0.08)" }}
                  transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                  className="group rounded-xl border border-canvasLine bg-surface p-6 dark:border-dark-line dark:bg-dark-surface md:p-7"
                >
                  {/* Top row: title + status */}
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-ink dark:text-dark-ink md:text-lg">
                          {proj.title}
                        </h3>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] uppercase tracking-widest text-action">
                        {proj.role}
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
      </div>

      {/* Case study interactive modal */}
      {isCaseStudyOpen && (
        <CalendarCaseStudyModal
          isOpen={isCaseStudyOpen}
          onClose={() => setIsCaseStudyOpen(false)}
        />
      )}
    </section>
  );
}

