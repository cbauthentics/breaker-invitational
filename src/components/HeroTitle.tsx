"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroTitle() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number, y = 18) => ({
    initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion ? { duration: 0 } : { duration: 0.7, delay, ease },
  });

  return (
    <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-6 text-center">
      <motion.div {...enter(0.05, 0)} className="mb-6 sm:mb-8">
        <Image
          src="/logo-cb-authentics.png"
          alt="CB Authentics"
          width={140}
          height={140}
          priority
          className="h-16 w-auto sm:h-[4.75rem]"
        />
      </motion.div>

      <motion.p
        {...enter(0.2)}
        className="font-display text-[clamp(0.95rem,2vw,1.15rem)] tracking-[0.5em] text-white"
      >
        THE
      </motion.p>

      <motion.h1
        {...enter(0.32)}
        className="mt-1 font-display text-[clamp(3.2rem,11vw,7rem)] leading-[0.9] tracking-[0.02em] text-white"
      >
        BREAKER
      </motion.h1>

      <motion.p
        {...enter(0.42)}
        className="mt-1 font-display text-[clamp(1.5rem,5.5vw,3.25rem)] leading-[0.95] tracking-[0.08em] text-cb-blue"
      >
        INVITATIONAL
      </motion.p>

      <motion.p
        {...enter(0.55, 12)}
        className="mt-7 text-[clamp(0.68rem,1.4vw,0.8rem)] font-medium tracking-[0.28em] text-silver"
      >
        PRESENTED BY <span className="text-cb-blue">CB</span> AUTHENTICS
      </motion.p>

      <motion.p
        {...enter(0.7, 12)}
        className="mt-5 max-w-lg text-[clamp(0.72rem,1.5vw,0.88rem)] font-medium tracking-[0.22em] text-white/90"
      >
        ONE WEEKEND. ELITE COMPANY. ONE CHAMPION.
      </motion.p>
    </div>
  );
}
