"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { profile } from "@/data/content";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const about = document.getElementById("about");
    if (!about) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show once About section has entered or passed
        setVisible(
          entry.isIntersecting || entry.boundingClientRect.top < 0
        );
      },
      { rootMargin: "-10% 0px 0px 0px" }
    );

    observer.observe(about);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={profile.socials.calendly}
          target="_blank"
          rel="noopener noreferrer"
          initial={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.7, y: 20 }}
          animate={shouldReduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.7, y: 20 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          id="floating-cta-calendly"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-action px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(184,134,11,0.40)] transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(184,134,11,0.55)]"
          aria-label="Book a discovery call with Harroun"
        >
          <CalendarDays size={16} />
          <span>Book a call</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
