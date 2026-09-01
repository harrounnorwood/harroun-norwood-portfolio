"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FolderKanban,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Maximize2,
  Minimize2,
  CalendarDays,
  CalendarRange,
  Zap,
  Sliders,
  Compass,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { executiveCalendarCaseStudy, profile } from "@/data/content";

interface CalendarCaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const toolIconMap: Record<string, typeof Calendar> = {
  Calendar,
  FolderKanban,
  Clock,
  MessageSquare,
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export default function CalendarCaseStudyModal({
  isOpen,
  onClose,
}: CalendarCaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<"day" | "weekly" | "month">("day");
  const [isZoomed, setIsZoomed] = useState(false);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const data = executiveCalendarCaseStudy;

  const views = data.showcaseViews;
  const currentIndex = views.findIndex((v) => v.id === activeTab);

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideDirection(-1);
    const nextIdx = (currentIndex - 1 + views.length) % views.length;
    setActiveTab(views[nextIdx].id as "day" | "weekly" | "month");
  }, [currentIndex, views]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSlideDirection(1);
    const nextIdx = (currentIndex + 1) % views.length;
    setActiveTab(views[nextIdx].id as "day" | "weekly" | "month");
  }, [currentIndex, views]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setIsZoomed(false);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle keyboard arrow and ESC navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (isZoomed) {
        if (e.key === "ArrowLeft") {
          handlePrev();
        } else if (e.key === "ArrowRight") {
          handleNext();
        }
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isZoomed, onClose, handlePrev, handleNext]);

  const currentView =
    views.find((v) => v.id === activeTab) || views[0];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.25, ease: [0.25, 0.8, 0.25, 1] }}
              className="relative z-10 flex h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-canvasLine bg-surface shadow-2xl dark:border-dark-line dark:bg-dark-surface"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-canvasLine bg-surface/95 px-5 py-4 backdrop-blur dark:border-dark-line dark:bg-dark-surface/95 md:px-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-action/40 bg-actionSoft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-action dark:border-action/30 dark:bg-dark-actionSoft">
                    <Sparkles size={11} />
                    {data.badge}
                  </span>
                  <span className="hidden rounded-full border border-canvasLine bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-muted dark:border-dark-line dark:bg-dark-canvas dark:text-dark-muted sm:inline-block">
                    Portfolio Demonstration
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-canvasLine bg-canvas text-muted transition-colors hover:bg-canvasLine hover:text-ink dark:border-dark-line dark:bg-dark-canvas dark:text-dark-muted dark:hover:bg-dark-line dark:hover:text-dark-ink"
                    aria-label="Close case study modal"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Modal Body - Scrollable */}
              <div className="flex-1 overflow-y-auto px-5 py-6 text-ink dark:text-dark-ink md:px-8 md:py-10">
                <div className="mx-auto max-w-4xl space-y-14">
                  {/* 1. HERO SECTION */}
                  <section className="space-y-6">
                    <div className="space-y-3">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-action">
                        Executive Assistant Case Study
                      </p>
                      <h1
                        id="case-study-title"
                        className="font-display text-3xl font-extrabold tracking-tight text-ink dark:text-dark-ink md:text-4xl lg:text-5xl"
                      >
                        {data.title}
                      </h1>
                      <p className="text-base text-muted dark:text-dark-muted md:text-xl md:leading-relaxed">
                        {data.shortDescription}
                      </p>
                    </div>

                    {/* Disclaimers & Tags bar */}
                    <div className="flex flex-wrap items-center gap-2 border-y border-canvasLine py-3 dark:border-dark-line">
                      <span className="font-mono text-xs font-medium text-action">
                        Simulated Executive Calendar
                      </span>
                      <span className="text-canvasLine dark:text-dark-line">•</span>
                      <span className="font-mono text-xs text-muted dark:text-dark-muted">
                        Role: {data.snapshot.role}
                      </span>
                      <span className="text-canvasLine dark:text-dark-line">•</span>
                      <span className="font-mono text-xs text-muted dark:text-dark-muted">
                        {data.toolsText}
                      </span>
                    </div>

                    {/* Quick Impact Highlight Bar */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
                      {data.outcomes.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-canvasLine bg-canvas p-4 text-center dark:border-dark-line dark:bg-dark-canvas"
                        >
                          <p className="font-display text-2xl font-bold text-action md:text-3xl">
                            {item.value}
                          </p>
                          <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted dark:text-dark-muted">
                            {item.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 2. THE SCENARIO */}
                  <section className="space-y-6">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                        <AlertCircle size={16} />
                      </div>
                      <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                        {data.scenario.heading}
                      </h2>
                    </div>

                    <div className="rounded-xl border border-action/20 bg-actionSoft/30 p-5 dark:border-action/20 dark:bg-dark-actionSoft/20 md:p-6">
                      <p className="text-sm leading-relaxed text-ink dark:text-dark-ink md:text-base">
                        {data.scenario.context}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {data.scenario.painPoints.map((pain) => (
                        <div
                          key={pain.title}
                          className="rounded-xl border border-canvasLine bg-canvas p-4 dark:border-dark-line dark:bg-dark-canvas"
                        >
                          <h3 className="mb-1 text-sm font-bold text-ink dark:text-dark-ink">
                            {pain.title}
                          </h3>
                          <p className="text-xs leading-relaxed text-muted dark:text-dark-muted">
                            {pain.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 3. PROJECT SNAPSHOT */}
                  <section className="space-y-6">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                        <FolderKanban size={16} />
                      </div>
                      <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                        Project Snapshot
                      </h2>
                    </div>

                    <div className="grid gap-4 rounded-xl border border-canvasLine bg-canvas p-5 dark:border-dark-line dark:bg-dark-canvas sm:grid-cols-3 md:p-6">
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-muted dark:text-dark-muted">
                          Designated Role
                        </span>
                        <p className="mt-1 font-semibold text-ink dark:text-dark-ink">
                          {data.snapshot.role}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-muted dark:text-dark-muted">
                          Engagement Context
                        </span>
                        <p className="mt-1 font-semibold text-ink dark:text-dark-ink">
                          {data.snapshot.type}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-muted dark:text-dark-muted">
                          Core Objective
                        </span>
                        <p className="mt-1 text-xs leading-relaxed text-muted dark:text-dark-muted">
                          {data.snapshot.primaryObjective}
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* 4. CALENDAR SYSTEM */}
                  <section className="space-y-6">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                        <Sliders size={16} />
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                          {data.system.heading}
                        </h2>
                        <p className="mt-1 text-sm text-muted dark:text-dark-muted">
                          {data.system.description}
                        </p>
                      </div>
                    </div>

                    {/* Color-Coded Taxonomy Grid */}
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {data.system.colorCodes.map((code) => (
                        <div
                          key={code.name}
                          className="flex flex-col justify-between rounded-xl border border-canvasLine bg-canvas p-4 dark:border-dark-line dark:bg-dark-canvas"
                        >
                          <div className="mb-2 flex items-center justify-between">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${code.colorBg}`}
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: code.colorHex }}
                              />
                              {code.name}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-muted dark:text-dark-muted">
                            {code.purpose}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Operating Cadence Rules */}
                    <div className="rounded-xl border border-canvasLine bg-canvas p-5 dark:border-dark-line dark:bg-dark-canvas md:p-6">
                      <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-action">
                        Standard Operating Cadence Rules
                      </h3>
                      <div className="grid gap-4 sm:grid-cols-3">
                        {data.system.rules.map((rule) => (
                          <div key={rule.rule} className="space-y-1">
                            <div className="flex items-center gap-1.5 font-semibold text-ink dark:text-dark-ink text-sm">
                              <CheckCircle2 size={14} className="text-action" />
                              {rule.rule}
                            </div>
                            <p className="text-xs leading-relaxed text-muted dark:text-dark-muted">
                              {rule.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* 5. INTERACTIVE CALENDAR SHOWCASE (DAY / WEEK / MONTH) */}
                  <section className="space-y-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                            <Calendar size={16} />
                          </div>
                          <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                            Interactive Calendar Showcase
                          </h2>
                        </div>
                        <p className="mt-1 text-sm text-muted dark:text-dark-muted">
                          Switch between Day, Week, and Month views to examine the full system in action.
                        </p>
                      </div>

                      {/* View Switcher Tabs - Reordered to Daily, Weekly, Monthly */}
                      <div className="flex rounded-lg border border-canvasLine bg-canvas p-1 dark:border-dark-line dark:bg-dark-canvas">
                        <button
                          type="button"
                          onClick={() => {
                            setSlideDirection(1);
                            setActiveTab("day");
                          }}
                          className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                            activeTab === "day"
                              ? "bg-action text-white shadow-sm"
                              : "text-muted hover:text-ink dark:text-dark-muted dark:hover:text-dark-ink"
                          }`}
                        >
                          <Clock size={13} />
                          Daily
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSlideDirection(activeTab === "day" ? 1 : -1);
                            setActiveTab("weekly");
                          }}
                          className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                            activeTab === "weekly"
                              ? "bg-action text-white shadow-sm"
                              : "text-muted hover:text-ink dark:text-dark-muted dark:hover:text-dark-ink"
                          }`}
                        >
                          <CalendarRange size={13} />
                          Weekly
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSlideDirection(-1);
                            setActiveTab("month");
                          }}
                          className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                            activeTab === "month"
                              ? "bg-action text-white shadow-sm"
                              : "text-muted hover:text-ink dark:text-dark-muted dark:hover:text-dark-ink"
                          }`}
                        >
                          <CalendarDays size={13} />
                          Monthly
                        </button>
                      </div>
                    </div>

                    {/* Showcase Image Display & Zoom Trigger */}
                    <div
                      onClick={() => setIsZoomed(true)}
                      className="group relative cursor-pointer overflow-hidden rounded-xl border border-canvasLine bg-black/90 transition-all hover:border-action/50 dark:border-dark-line"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <Image
                          src={currentView.image}
                          alt={currentView.label}
                          fill
                          priority
                          className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                          sizes="(max-width: 1024px) 100vw, 900px"
                        />
                      </div>

                      {/* Image overlay badge & expand button */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-lg bg-black/75 p-2.5 backdrop-blur-md md:bottom-4 md:left-4 md:right-4">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-action/90 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                            {currentView.badge}
                          </span>
                          <span className="text-xs font-semibold text-white">
                            {currentView.label}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsZoomed(true);
                          }}
                          className="inline-flex items-center gap-1 rounded bg-white/20 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/30"
                        >
                          <Maximize2 size={12} />
                          Full Preview
                        </button>
                      </div>
                    </div>

                    {/* Highlights for Active View */}
                    <div className="rounded-xl border border-canvasLine bg-canvas p-5 dark:border-dark-line dark:bg-dark-canvas md:p-6">
                      <p className="mb-3 text-sm font-medium text-ink dark:text-dark-ink">
                        {currentView.summary}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {currentView.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-muted dark:text-dark-muted">
                            <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-action" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* 6. HOW I MANAGE AN EXECUTIVE CALENDAR */}
                  <section className="space-y-6">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                        <ShieldCheck size={16} />
                      </div>
                      <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                        How I Manage an Executive Calendar
                      </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {data.methodology.map((m) => (
                        <div
                          key={m.step}
                          className="relative rounded-xl border border-canvasLine bg-canvas p-5 dark:border-dark-line dark:bg-dark-canvas"
                        >
                          <span className="font-mono text-2xl font-black text-action/30 dark:text-action/20">
                            {m.step}
                          </span>
                          <h3 className="mt-2 text-sm font-bold text-ink dark:text-dark-ink">
                            {m.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-muted dark:text-dark-muted">
                            {m.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 7. BEFORE VS AFTER */}
                  <section className="space-y-6">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                        <Zap size={16} />
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                          Before vs After Transformation
                        </h2>
                        <p className="mt-1 text-sm text-muted dark:text-dark-muted">
                          Quantifiable shift from reactive chaos to proactive executive architecture.
                        </p>
                      </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-canvasLine dark:border-dark-line">
                      <div className="grid grid-cols-1 divide-y divide-canvasLine dark:divide-dark-line md:grid-cols-2 md:divide-x md:divide-y-0">
                        {/* Before Column */}
                        <div className="bg-rose-500/5 p-5 dark:bg-rose-950/10 md:p-6">
                          <div className="mb-4 inline-flex items-center gap-1.5 rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                            <AlertCircle size={13} />
                            Before: Reactive Chaos
                          </div>
                          <ul className="space-y-4">
                            {data.beforeAfter.map((item) => (
                              <li key={item.metric} className="space-y-1">
                                <span className="font-mono text-[11px] font-semibold text-rose-600/80 dark:text-rose-400/80">
                                  {item.metric}
                                </span>
                                <p className="text-xs leading-relaxed text-muted dark:text-dark-muted">
                                  {item.before}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* After Column */}
                        <div className="bg-emerald-500/5 p-5 dark:bg-emerald-950/10 md:p-6">
                          <div className="mb-4 inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 size={13} />
                            After: Engineered Calendar
                          </div>
                          <ul className="space-y-4">
                            {data.beforeAfter.map((item) => (
                              <li key={item.metric} className="space-y-1">
                                <span className="font-mono text-[11px] font-semibold text-emerald-600/80 dark:text-emerald-400/80">
                                  {item.metric}
                                </span>
                                <p className="text-xs font-medium leading-relaxed text-ink dark:text-dark-ink">
                                  {item.after}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* 8. CALENDAR MANAGEMENT WORKFLOW */}
                  <section className="space-y-6">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                        <Compass size={16} />
                      </div>
                      <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                        Calendar Management Workflow
                      </h2>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-5">
                      {data.workflowSteps.map((step) => (
                        <div
                          key={step.num}
                          className="flex flex-col justify-between rounded-xl border border-canvasLine bg-canvas p-4 dark:border-dark-line dark:bg-dark-canvas"
                        >
                          <div>
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-action text-xs font-bold text-white">
                              {step.num}
                            </span>
                            <h3 className="mt-3 text-xs font-bold uppercase tracking-wider text-ink dark:text-dark-ink">
                              {step.name}
                            </h3>
                          </div>
                          <p className="mt-2 text-[11px] leading-relaxed text-muted dark:text-dark-muted">
                            {step.action}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 9. TOOLS & INTEGRATIONS */}
                  <section className="space-y-6">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-actionSoft text-action dark:bg-dark-actionSoft">
                        <FolderKanban size={16} />
                      </div>
                      <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink">
                        Tools &amp; Stack
                      </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {data.tools.map((t) => {
                        const IconComponent = toolIconMap[t.icon] || Calendar;
                        return (
                          <div
                            key={t.name}
                            className="flex items-start gap-3 rounded-xl border border-canvasLine bg-canvas p-4 dark:border-dark-line dark:bg-dark-canvas"
                          >
                            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-actionSoft text-action dark:bg-dark-actionSoft">
                              <IconComponent size={18} />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-ink dark:text-dark-ink">
                                {t.name}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-muted dark:text-dark-muted">
                                {t.role}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* 10. OUTCOMES */}
                  <section className="rounded-2xl border border-action/30 bg-actionSoft/20 p-6 dark:border-action/20 dark:bg-dark-actionSoft/20 md:p-8">
                    <div className="mb-6 text-center">
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-action">
                        Measurable Performance
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-bold text-ink dark:text-dark-ink md:text-3xl">
                        Demonstrated Results &amp; Value
                      </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                      {data.outcomes.map((o) => (
                        <div
                          key={o.label}
                          className="rounded-xl border border-canvasLine bg-surface p-4 text-center dark:border-dark-line dark:bg-dark-surface"
                        >
                          <p className="font-display text-3xl font-extrabold text-action">
                            {o.value}
                          </p>
                          <p className="mt-1 text-xs text-muted dark:text-dark-muted">
                            {o.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 11. FINAL CTA */}
                  <section className="rounded-2xl border border-canvasLine bg-surface p-6 text-center dark:border-dark-line dark:bg-dark-surface md:p-10">
                    <h2 className="font-display text-2xl font-bold text-ink dark:text-dark-ink md:text-3xl">
                      Need proactive calendar management for your executive team?
                    </h2>
                    <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-muted dark:text-dark-muted md:text-base">
                      I bring rigorous structure, async-friendly communication, and precision gatekeeping so you can focus on building and scaling your business.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={profile.socials.calendly}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-action px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-action/90"
                      >
                        Book a Meeting <ArrowRight size={14} />
                      </a>
                      <a
                        href="#contact"
                        onClick={onClose}
                        className="inline-flex items-center gap-2 rounded-xl border border-canvasLine bg-canvas px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-canvasLine dark:border-dark-line dark:bg-dark-canvas dark:text-dark-ink dark:hover:bg-dark-line"
                      >
                        Send a Message
                      </a>
                    </div>
                  </section>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TOP-LEVEL FULL SCREEN LIGHTBOX ZOOM WITH SCROLL & SWIPE NAVIGATION */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/95 p-3 sm:p-5 backdrop-blur-xl"
            onClick={() => setIsZoomed(false)}
          >
            {/* Top Bar with Clear Controls */}
            <div
              className="flex items-center justify-between border-b border-white/10 pb-3 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-action px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-white">
                  {currentView.badge}
                </span>
                <span className="text-sm sm:text-base font-bold">{currentView.label}</span>
                <span className="hidden rounded-full bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/70 md:inline-block">
                  {currentIndex + 1} of {views.length}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-xs text-white/50 md:inline-block">
                  Use ← / → arrows or swipe left/right
                </span>
                <button
                  type="button"
                  onClick={() => setIsZoomed(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-white/25"
                  aria-label="Close full preview"
                >
                  <Minimize2 size={15} />
                  Close
                </button>
              </div>
            </div>

            {/* Main Image Viewer Area with Navigation Arrows & Swipe Support */}
            <div
              className="relative flex-1 w-full flex items-center justify-center overflow-hidden my-2"
              onClick={() => setIsZoomed(false)}
            >
              {/* Left Navigation Arrow */}
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-2 sm:left-6 z-20 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white shadow-xl backdrop-blur-md transition-all hover:scale-110 hover:border-action hover:bg-action active:scale-95"
                aria-label="Previous view (Daily/Weekly/Monthly)"
              >
                <ChevronLeft size={24} className="sm:size-7" />
              </button>

              {/* Right Navigation Arrow */}
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-2 sm:right-6 z-20 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white shadow-xl backdrop-blur-md transition-all hover:scale-110 hover:border-action hover:bg-action active:scale-95"
                aria-label="Next view (Daily/Weekly/Monthly)"
              >
                <ChevronRight size={24} className="sm:size-7" />
              </button>

              {/* Interactive Slide Container with Horizontal Drag / Swipe */}
              <AnimatePresence initial={false} custom={slideDirection} mode="wait">
                <motion.div
                  key={currentView.id}
                  custom={slideDirection}
                  initial={{ opacity: 0, x: slideDirection * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDirection * -60 }}
                  transition={{ duration: 0.22, ease: [0.25, 0.8, 0.25, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_e, { offset, velocity }) => {
                    const swipe = swipePower(offset.x, velocity.x);
                    if (swipe < -swipeConfidenceThreshold || offset.x < -60) {
                      handleNext();
                    } else if (swipe > swipeConfidenceThreshold || offset.x > 60) {
                      handlePrev();
                    }
                  }}
                  className="relative h-full w-full max-w-7xl max-h-[82vh] cursor-grab active:cursor-grabbing select-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={currentView.image}
                    alt={currentView.label}
                    fill
                    priority
                    draggable={false}
                    className="object-contain drop-shadow-2xl pointer-events-none"
                    sizes="100vw"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom View Switcher Pills */}
            <div
              className="flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-3"
              onClick={(e) => e.stopPropagation()}
            >
              {views.map((view, idx) => {
                const isActive = activeTab === view.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => {
                      setSlideDirection(idx > currentIndex ? 1 : -1);
                      setActiveTab(view.id as "day" | "weekly" | "month");
                    }}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold transition-all ${
                      isActive
                        ? "bg-action text-white shadow-lg ring-2 ring-white/40 scale-105"
                        : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    {view.id === "day" && <Clock size={13} />}
                    {view.id === "weekly" && <CalendarRange size={13} />}
                    {view.id === "month" && <CalendarDays size={13} />}
                    <span>{view.id === "day" ? "Daily" : view.id === "weekly" ? "Weekly" : "Monthly"}</span>
                    <span className="text-[10px] opacity-70">({idx + 1}/3)</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

