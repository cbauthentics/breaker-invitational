"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroTitle() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number, y = 10) => ({
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion ? { duration: 0 } : { duration: 0.7, delay, ease },
  });

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-6">
      <motion.div {...enter(0.04, 0)} className="logo-glow mb-4 sm:mb-5">
        <Image
          src="/logo-cb-authentics.png"
          alt="CB Authentics"
          width={160}
          height={160}
          priority
          className="h-14 w-auto sm:h-[4.75rem] lg:h-[5.25rem]"
        />
      </motion.div>

      <motion.p
        {...enter(0.14)}
        className="font-display text-[clamp(0.9rem,1.8vw,1.1rem)] tracking-[0.5em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
      >
        THE
      </motion.p>

      <motion.h1
        {...enter(0.2)}
        className="mt-0.5 font-display text-[clamp(2.85rem,10.5vw,7.25rem)] leading-[0.9] tracking-[0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]"
      >
        BREAKER
      </motion.h1>

      <motion.p
        {...enter(0.28)}
        className="mt-0.5 font-display text-[clamp(1.4rem,5.4vw,3.35rem)] leading-[0.95] tracking-[0.08em] text-cb-blue drop-shadow-[0_2px_16px_rgba(0,0,0,0.7)]"
      >
        INVITATIONAL
      </motion.p>

      <motion.div
        {...enter(0.38)}
        className="mt-5 flex items-center gap-3 sm:mt-6 sm:gap-4"
      >
        <span className="h-px w-6 bg-white/30 sm:w-12" aria-hidden />
        <p className="text-[clamp(0.65rem,1.3vw,0.78rem)] font-semibold tracking-[0.28em] text-white/95">
          PRESENTED BY <span className="text-cb-blue">CB</span> AUTHENTICS
        </p>
        <span className="h-px w-6 bg-white/30 sm:w-12" aria-hidden />
      </motion.div>

      <motion.p
        {...enter(0.46)}
        className="mt-4 max-w-md text-[clamp(0.68rem,1.35vw,0.84rem)] font-medium tracking-[0.2em] text-white/92 sm:mt-5"
      >
        ONE WEEKEND. ELITE COMPANY. ONE CHAMPION.
      </motion.p>
    </div>
  );
}
