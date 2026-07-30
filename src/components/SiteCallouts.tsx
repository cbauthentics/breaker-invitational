"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteCallouts() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Event announcements"
      className="relative z-10 bg-[#050608] px-6 pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease }}
          className="flex min-h-[11rem] flex-col items-center justify-center border border-cb-blue/40 bg-black/40 px-7 py-8 text-center transition-colors duration-300 hover:border-cb-blue/70 sm:min-h-[12rem]"
        >
          <p className="font-display text-[clamp(1.5rem,2.8vw,2rem)] tracking-[0.1em] text-white uppercase">
            Launching Soon
          </p>
          <p className="mt-3 text-[0.78rem] font-semibold tracking-[0.18em] text-cb-blue uppercase">
            Invitations are limited.
          </p>
          <p className="mt-2 text-[0.78rem] tracking-[0.1em] text-white/88 uppercase">
            Think you have what it takes?
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.08, ease }}
          className="flex min-h-[11rem] flex-col items-center justify-center border border-cb-blue/40 bg-black/40 px-7 py-8 text-center transition-colors duration-300 hover:border-cb-blue/70 sm:min-h-[12rem]"
        >
          <p className="text-[0.78rem] tracking-[0.16em] text-white/88 uppercase">
            Interested in
          </p>
          <p className="mt-2 font-display text-[clamp(1.2rem,2.4vw,1.7rem)] tracking-[0.08em] text-cb-blue uppercase">
            Sponsoring the Event?
          </p>
          <p className="mt-3 text-[0.78rem] tracking-[0.16em] text-white uppercase">
            Apply Below
          </p>
        </motion.div>
      </div>
    </section>
  );
}
