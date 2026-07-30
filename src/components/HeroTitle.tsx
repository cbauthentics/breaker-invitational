"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroTitle() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number, y = 12) => ({
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion ? { duration: 0 } : { duration: 0.8, delay, ease },
  });

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
      <motion.div {...enter(0.05, 0)} className="logo-glow mb-5 sm:mb-6">
        <Image
          src="/logo-cb-authentics.png"
          alt="CB Authentics"
          width={160}
          height={160}
          priority
          className="h-[4.5rem] w-auto sm:h-[5.25rem] lg:h-[5.75rem]"
        />
      </motion.div>

      <motion.p
        {...enter(0.18)}
        className="font-display text-[clamp(0.95rem,2vw,1.15rem)] tracking-[0.55em] text-white/92"
      >
        THE
      </motion.p>

      <motion.h1
        {...enter(0.26)}
        className="mt-1 font-display text-[clamp(3.25rem,11.5vw,7.5rem)] leading-[0.88] tracking-[0.01em] text-white"
      >
        <span className="breaker-sheen">BREAKER</span>
      </motion.h1>

      <motion.p
        {...enter(0.34)}
        className="mt-1 font-display text-[clamp(1.55rem,5.8vw,3.5rem)] leading-[0.95] tracking-[0.08em] text-cb-blue"
      >
        INVITATIONAL
      </motion.p>

      <motion.div {...enter(0.44)} className="mt-6 flex items-center gap-4 sm:mt-7">
        <span className="h-px w-8 bg-white/30 sm:w-14" aria-hidden />
        <p className="text-[clamp(0.68rem,1.35vw,0.8rem)] font-medium tracking-[0.3em] text-silver uppercase">
          Presented by <span className="text-cb-blue">CB</span> Authentics
        </p>
        <span className="h-px w-8 bg-white/30 sm:w-14" aria-hidden />
      </motion.div>

      <motion.div
        {...enter(0.54)}
        className="mt-5 space-y-1 text-[clamp(0.72rem,1.45vw,0.88rem)] font-medium tracking-[0.26em] text-white/90 uppercase sm:mt-6"
      >
        <p>One Weekend.</p>
        <p>Elite Company.</p>
        <p>One Champion.</p>
      </motion.div>
    </div>
  );
}
