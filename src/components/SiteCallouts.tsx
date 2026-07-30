"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteCallouts() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Event announcements"
      className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 gap-5 px-6 pb-9 sm:grid-cols-2 lg:gap-6 lg:pb-6"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease }}
        className={`callout-box rounded-[2px] border border-cb-blue/35 bg-[#050608]/6 px-7 py-7 text-center backdrop-blur-[2px] sm:px-8 sm:py-8 ${
          reduceMotion ? "" : "callout-glow"
        }`}
      >
        <p className="font-display text-[clamp(1.45rem,2.8vw,1.95rem)] tracking-[0.1em] text-white uppercase">
          Launching Soon
        </p>
        <p className="mt-3 text-[0.76rem] font-semibold tracking-[0.2em] text-cb-blue uppercase">
          Invitations are limited.
        </p>
        <p className="mt-2 text-[0.76rem] tracking-[0.12em] text-white/88 uppercase">
          Think you have what it takes?
        </p>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.08, ease }}
        className={`callout-box rounded-[2px] border border-cb-blue/35 bg-[#050608]/6 px-7 py-7 text-center backdrop-blur-[2px] sm:px-8 sm:py-8 ${
          reduceMotion ? "" : "callout-glow"
        }`}
      >
        <p className="text-[0.76rem] tracking-[0.18em] text-white/88 uppercase">
          Interested in
        </p>
        <p className="mt-2 font-display text-[clamp(1.15rem,2.4vw,1.65rem)] tracking-[0.08em] text-cb-blue uppercase">
          Sponsoring the Event?
        </p>
        <p className="mt-3 text-[0.76rem] tracking-[0.18em] text-white uppercase">
          Apply Below
        </p>
      </motion.div>
    </section>
  );
}
