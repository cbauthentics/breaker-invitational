"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ScrollIndicator() {
  const reduceMotion = useReducedMotion();

  return (
    <a
      href="#experience"
      aria-label="Scroll to experience section"
      className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/55 transition-colors hover:text-white/80"
    >
      <span className="text-[0.65rem] tracking-[0.28em] uppercase">Scroll</span>
      <motion.span
        aria-hidden
        className="block h-8 w-px bg-gradient-to-b from-white/70 to-transparent"
        animate={reduceMotion ? undefined : { opacity: [0.35, 1, 0.35], y: [0, 6, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
      />
    </a>
  );
}
