"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Text-free cinematic hero background.
 * Source file: /hero-background-placeholder.jpg
 * Contains only mansion, pool, golf landscape — no embedded branding or copy.
 */
export function HeroBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute inset-0 origin-center will-change-transform"
        initial={false}
        animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.04] }}
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 26,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }
        }
      >
        <Image
          src="/hero-background-placeholder.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[46%_40%] sm:object-[48%_42%] lg:object-center"
        />
      </motion.div>

      <div className="hero-overlay absolute inset-0" />
    </div>
  );
}
