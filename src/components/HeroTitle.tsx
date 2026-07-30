"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroTitle() {
  const reduceMotion = useReducedMotion();

  const fade = (delay: number) => ({
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion
      ? { duration: 0 }
      : { duration: 0.85, delay, ease },
  });

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
      <motion.div {...fade(0.08)} className="logo-glow mb-5 sm:mb-6 lg:mb-7">
        <Image
          src="/logo-cb-authentics.png"
          alt="CB Authentics"
          width={140}
          height={140}
          priority
          className="h-[4.25rem] w-auto sm:h-[5rem] lg:h-[5.5rem]"
        />
      </motion.div>

      <motion.p
        {...fade(0.16)}
        className="font-display text-[clamp(0.95rem,2vw,1.2rem)] tracking-[0.55em] text-white/90"
      >
        THE
      </motion.p>

      <motion.h1
        {...fade(0.22)}
        className="mt-1 font-display text-[clamp(3.4rem,12vw,7.75rem)] leading-[0.88] tracking-[0.01em] text-white"
      >
        <span className="breaker-sheen">BREAKER</span>
      </motion.h1>

      <motion.p
        {...fade(0.3)}
        className="mt-1 font-display text-[clamp(1.65rem,6vw,3.6rem)] leading-[0.95] tracking-[0.08em] text-cb-blue"
      >
        INVITATIONAL
      </motion.p>

      <motion.div
        {...fade(0.38)}
        className="mt-6 flex items-center gap-4 sm:mt-7"
      >
        <span className="h-px w-8 bg-white/30 sm:w-14" aria-hidden />
        <p className="text-[clamp(0.68rem,1.4vw,0.82rem)] font-medium tracking-[0.32em] text-silver uppercase">
          Presented by <span className="text-cb-blue">CB</span> Authentics
        </p>
        <span className="h-px w-8 bg-white/30 sm:w-14" aria-hidden />
      </motion.div>

      <motion.p
        {...fade(0.46)}
        className="mt-5 max-w-lg text-[clamp(0.72rem,1.5vw,0.9rem)] font-medium tracking-[0.24em] text-white/88 uppercase sm:mt-6"
      >
        One Weekend. Elite Company. One Champion.
      </motion.p>
    </div>
  );
}
