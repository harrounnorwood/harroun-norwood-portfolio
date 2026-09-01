"use client";

import {
  Inbox,
  Database,
  FolderOpen,
  Bot,
  BarChart2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { services } from "@/data/content";
import FadeUp from "./FadeUp";

const iconMap: Record<string, LucideIcon> = {
  Inbox,
  Database,
  FolderOpen,
  Bot,
  BarChart2,
  Users,
};

export default function Services() {
  return (
    <section
      id="services"
      className="border-y border-canvasLine bg-surface px-6 py-20 dark:border-dark-line dark:bg-dark-surface md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-content">
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            Services
          </p>
        </FadeUp>

        <FadeUp delay={0.05}>
          <div className="mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl font-bold text-ink dark:text-dark-ink md:text-4xl">
              What I can take off your plate
            </h2>
            <a
              href="#contact"
              className="shrink-0 text-sm font-semibold text-action underline underline-offset-4 hover:opacity-70"
            >
              Get a custom scope →
            </a>
          </div>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => {
            const Icon = iconMap[svc.icon];
            return (
              <FadeUp key={svc.title} delay={0.08 + i * 0.06}>
                <motion.div
                  whileHover={{ y: -2, boxShadow: "0 10px 24px 0 rgba(252,211,77,0.08)" }}
                  transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                  className="group flex h-full flex-col rounded-xl border border-canvasLine bg-canvas p-5 dark:border-dark-line dark:bg-dark-canvas"
                >
                  {/* Left accent bar + icon row — replaces generic 01/02/03 */}
                  <div className="mb-4 flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-actionSoft transition-colors duration-200 group-hover:bg-action/15 dark:bg-dark-actionSoft">
                      {Icon && <Icon size={18} className="text-action" />}
                    </div>
                  </div>
                  <h3 className="mb-2 text-sm font-bold leading-snug text-ink dark:text-dark-ink">
                    {svc.title}
                  </h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-muted dark:text-dark-muted">
                    {svc.description}
                  </p>
                  {/* Tools row with a left border accent */}
                  <div className="border-l-2 border-action/30 pl-3 dark:border-action/20">
                    <p className="font-mono text-[11px] text-muted dark:text-dark-muted">{svc.tools}</p>
                  </div>
                </motion.div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
