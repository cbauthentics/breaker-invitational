"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Production hero background.
 * Active asset: /images/breaker-invitational-hero.webp
 * Master: /images/breaker-invitational-hero-master.png (3840×2160)
 */
export function HeroBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="absolute inset-0 origin-[50%_45%] will-change-transform"
        initial={false}
        animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.03] }}
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 28,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }
        }
      >
        <Image
          src="/images/breaker-invitational-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[48%_52%] sm:object-[50%_46%] lg:object-[50%_42%]"
        />
      </motion.div>

      <div className="hero-overlay absolute inset-0" />
    </div>
  );
}
