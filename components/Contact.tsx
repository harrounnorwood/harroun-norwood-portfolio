"use client";

import { Mail, Linkedin, Github, Phone, ArrowUpRight, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { contact, profile } from "@/data/content";
import FadeUp from "./FadeUp";

const linkClass =
  "group flex items-center justify-between rounded-xl border border-canvasLine bg-canvas px-5 py-4 transition-colors duration-200 hover:border-action/30 hover:bg-actionSoft dark:border-dark-line dark:bg-dark-canvas dark:hover:border-action/40 dark:hover:bg-dark-actionSoft";

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-canvasLine bg-surface px-6 py-20 dark:border-dark-line dark:bg-dark-surface md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-content">
        <FadeUp>
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.22em] leading-none text-action">
            Contact
          </p>
        </FadeUp>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          {/* Left: heading + description + Calendly CTA */}
          <div>
            <FadeUp delay={0.05}>
              <h2 className="mb-4 font-display text-3xl font-bold text-ink dark:text-dark-ink md:text-4xl lg:text-5xl">
                {contact.heading}
              </h2>
            </FadeUp>
            <FadeUp delay={0.12}>
              <p className="text-base leading-relaxed text-muted dark:text-dark-muted md:text-lg">
                {contact.description}
              </p>
            </FadeUp>

            {/* Calendly CTA — hero-level booking card */}
            <FadeUp delay={0.2}>
              <div className="mt-8">
                <motion.a
                  href={profile.socials.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.25, 0.8, 0.25, 1] }}
                  id="calendly-book-call-btn"
                  className="group relative flex items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-action via-[#a67c0f] to-[#d4a574] px-6 py-5 text-white shadow-[0_8px_32px_rgba(184,134,11,0.35)] transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(184,134,11,0.5)]"
                >
                  {/* Shimmer sweep on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />

                  <div className="flex items-center gap-4">
                    {/* Pulsing calendar icon */}
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-xl bg-white/30 opacity-50" />
                      <CalendarDays size={22} className="relative text-white" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-white/70">
                        Free 30-min call
                      </p>
                      <p className="text-base font-bold text-white">
                        Book a Discovery Call
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="hidden text-sm font-semibold text-white/80 sm:block">
                      via Calendly
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-white/80 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    />
                  </div>
                </motion.a>
              </div>
            </FadeUp>
          </div>

          {/* Right: links */}
          <div className="flex flex-col justify-center gap-4">
            {/* Email */}
            <FadeUp delay={0.1}>
              <motion.a
                href={`mailto:${profile.email}`}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                className={linkClass}
              >
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-action" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-ink dark:text-dark-ink">{profile.email}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-action dark:text-dark-muted"
                />
              </motion.a>
            </FadeUp>

            {/* Phone / WhatsApp */}
            <FadeUp delay={0.13}>
              <motion.a
                href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                className={linkClass}
              >
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-action" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                      WhatsApp / Phone
                    </p>
                    <p className="text-sm font-semibold text-ink dark:text-dark-ink">{profile.phone}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-action dark:text-dark-muted"
                />
              </motion.a>
            </FadeUp>

            {/* LinkedIn */}
            <FadeUp delay={0.16}>
              <motion.a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                className={linkClass}
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={18} className="text-action" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-ink dark:text-dark-ink">
                      Connect with me
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-action dark:text-dark-muted"
                />
              </motion.a>
            </FadeUp>

            {/* GitHub */}
            <FadeUp delay={0.22}>
              <motion.a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                className={linkClass}
              >
                <div className="flex items-center gap-3">
                  <Github size={18} className="text-action" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-ink dark:text-dark-ink">See my code</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-action dark:text-dark-muted"
                />
              </motion.a>
            </FadeUp>

            {/* Upwork / OnlineJobs.ph row */}
            <FadeUp delay={0.28}>
              <div className="grid grid-cols-2 gap-4">
                <motion.a
                  href={profile.socials.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                  className="group flex flex-col rounded-xl border border-canvasLine bg-canvas px-5 py-4 transition-colors duration-200 hover:border-trigger/30 hover:bg-triggerSoft dark:border-dark-line dark:bg-dark-canvas dark:hover:border-trigger/20 dark:hover:bg-dark-triggerSoft"
                >
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                    Upwork
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink dark:text-dark-ink">
                    Hire me →
                  </p>
                </motion.a>
                <motion.a
                  href={profile.socials.onlinejobs}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.18, ease: [0.25, 0.8, 0.25, 1] }}
                  className="group flex flex-col rounded-xl border border-canvasLine bg-canvas px-5 py-4 transition-colors duration-200 hover:border-trigger/30 hover:bg-triggerSoft dark:border-dark-line dark:bg-dark-canvas dark:hover:border-trigger/20 dark:hover:bg-dark-triggerSoft"
                >
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted dark:text-dark-muted">
                    OnlineJobs.ph
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink dark:text-dark-ink">
                    View profile →
                  </p>
                </motion.a>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
