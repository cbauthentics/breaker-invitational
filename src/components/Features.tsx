"use client";

import { motion, useReducedMotion } from "framer-motion";
import { features } from "@/data/site";
import { FeatureIcon } from "@/components/icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Event highlights"
      className="relative z-10 mx-auto w-full max-w-6xl px-5 py-6 sm:px-6 lg:py-4"
    >
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-5 lg:items-start lg:gap-0">
        {features.map((feature, index) => (
          <motion.li
            key={feature.id}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : 0.04 + index * 0.07,
              ease,
            }}
            className="group relative flex min-h-[7.5rem] flex-col items-center px-2 text-center sm:px-3 lg:min-h-[8.25rem] lg:px-3.5"
          >
            {index > 0 && (
              <span
                aria-hidden
                className="absolute top-2 bottom-2 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block"
              />
            )}
            <FeatureIcon
              id={feature.id}
              className="mb-2.5 h-8 w-8 text-cb-blue transition-[filter] duration-300 group-hover:drop-shadow-[0_0_6px_rgba(30,107,255,0.35)] sm:h-9 sm:w-9"
            />
            <h2 className="font-display text-[0.95rem] tracking-[0.1em] text-white uppercase sm:text-[1rem]">
              {feature.title}
            </h2>
            <p className="mt-1.5 max-w-[14.5rem] text-[0.75rem] leading-relaxed text-silver/90 sm:text-[0.78rem]">
              {feature.description}
            </p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
