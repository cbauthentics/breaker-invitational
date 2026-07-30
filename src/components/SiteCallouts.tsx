"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteCallouts() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Event announcements"
      className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 px-5 pb-8 sm:grid-cols-2 sm:items-stretch sm:gap-5 sm:px-6 lg:gap-6 lg:pb-5"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, ease }}
        className={`callout-box flex min-h-[9.5rem] flex-col items-center justify-center rounded-[2px] border border-cb-blue/30 bg-[#050608]/65 px-6 py-6 text-center backdrop-blur-[2px] sm:min-h-[10.5rem] sm:px-7 sm:py-7 ${
          reduceMotion ? "" : "callout-glow"
        }`}
      >
        <p className="font-display text-[clamp(1.35rem,2.6vw,1.85rem)] tracking-[0.1em] text-white uppercase">
          Launching Soon
        </p>
        <p className="mt-2.5 text-[0.74rem] font-semibold tracking-[0.18em] text-cb-blue uppercase">
          Invitations are limited.
        </p>
        <p className="mt-1.5 text-[0.74rem] tracking-[0.1em] text-white/88 uppercase">
          Think you have what it takes?
        </p>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.06, ease }}
        className={`callout-box flex min-h-[9.5rem] flex-col items-center justify-center rounded-[2px] border border-cb-blue/30 bg-[#050608]/65 px-6 py-6 text-center backdrop-blur-[2px] sm:min-h-[10.5rem] sm:px-7 sm:py-7 ${
          reduceMotion ? "" : "callout-glow"
        }`}
      >
        <p className="text-[0.74rem] tracking-[0.16em] text-white/88 uppercase">
          Interested in
        </p>
        <p className="mt-2 font-display text-[clamp(1.1rem,2.2vw,1.55rem)] tracking-[0.08em] text-cb-blue uppercase">
          Sponsoring the Event?
        </p>
        <p className="mt-2.5 text-[0.74rem] tracking-[0.16em] text-white uppercase">
          Apply Below
        </p>
      </motion.div>
    </section>
  );
}
