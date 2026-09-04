"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { nav, profile } from "@/data/content";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sectionIds = nav
      .map((item) => item.href.replace("#", ""))
      .filter(Boolean);

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <motion.header
      initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: -36, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
      className="sticky top-0 z-50 border-b border-canvasLine/80 bg-canvas/85 backdrop-blur-md dark:border-dark-line/80 dark:bg-dark-canvas/90"
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 md:px-12">
        <a
          href="#"
          className="font-mono text-sm font-medium tracking-tight text-ink dark:text-dark-ink"
        >
          {profile.name.toLowerCase()}<span className="text-action">.norwood</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-action"
                    : "text-muted hover:text-ink dark:text-dark-muted dark:hover:text-dark-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-action"
                    transition={{ duration: 0.2, ease: [0.25, 0.8, 0.25, 1] }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50/80 px-2.5 py-1 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-breathe absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              {profile.availability}
            </span>
          </span>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md p-2 text-ink dark:text-dark-ink"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <X size={20} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <Menu size={20} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.25, 0.8, 0.25, 1] }}
            className="overflow-hidden border-t border-canvasLine bg-canvas dark:border-dark-line dark:bg-dark-canvas md:hidden"
          >
            <ul className="flex flex-col gap-4 px-6 py-4">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16, delay: i * 0.03 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-muted transition-colors hover:text-ink dark:text-dark-muted dark:hover:text-dark-ink"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-6 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50/80 px-2.5 py-1 dark:border-emerald-500/20 dark:bg-emerald-500/10">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-breathe absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  {profile.availability}
                </span>
              </span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
