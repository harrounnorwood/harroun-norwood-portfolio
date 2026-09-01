"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  /* Avoid hydration flash. next-themes needs the DOM to be ready */
  if (!mounted) return <div className="h-8 w-16 rounded-full" />;

  const dark = resolvedTheme === "dark";

  function toggle() {
    setTheme(dark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`
        group relative inline-flex h-8 w-16 shrink-0 cursor-pointer items-center rounded-full
        border-2 transition-all duration-300 ease-in-out
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2
        ${dark
          ? "border-action/60 bg-gradient-to-r from-[#1F1818] to-[#2a2218] shadow-[0_0_12px_rgba(184,134,11,0.5)]"
          : "border-amber-300/70 bg-gradient-to-r from-amber-50 to-orange-100 shadow-[0_0_12px_rgba(251,191,36,0.4)]"
        }
      `}
    >
      {/* Track icons */}
      <Sun
        size={11}
        className={`absolute left-1.5 top-1/2 -translate-y-1/2 transition-opacity duration-200 ${dark ? "opacity-30 text-slate-400" : "opacity-100 text-amber-500"}`}
      />
      <Moon
        size={11}
        className={`absolute right-1 top-1/2 -translate-y-1/2 transition-opacity duration-200 ${dark ? "opacity-100 text-amber-600" : "opacity-30 text-slate-400"}`}
      />

      {/* Sliding thumb */}
      <span
        className={`
          absolute top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full
          shadow-md transition-all duration-300 ease-in-out
          ${dark
            ? "translate-x-9 bg-gradient-to-br from-yellow-700 to-action shadow-[0_0_8px_rgba(184,134,11,0.7)]"
            : "translate-x-0.5 bg-gradient-to-br from-amber-300 to-orange-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"
          }
        `}
      >
        {dark
          ? <Moon size={10} className="text-white" />
          : <Sun size={10} className="text-white" />
        }
      </span>
    </button>
  );
}
