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
      className="relative z-10 mx-auto w-full max-w-6xl px-6 py-7 lg:py-5"
    >
      <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
        {features.map((feature, index) => (
          <motion.li
            key={feature.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.55,
              delay: reduceMotion ? 0 : 0.06 + index * 0.09,
              ease,
            }}
            className="group relative flex flex-col items-center px-3 text-center lg:px-4"
          >
            {index > 0 && (
              <span
                aria-hidden
                className="absolute top-1 bottom-1 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/18 to-transparent lg:block"
              />
            )}
            <FeatureIcon
              id={feature.id}
              className="mb-3 h-9 w-9 text-cb-blue transition-[filter,transform] duration-300 group-hover:scale-[1.03] group-hover:drop-shadow-[0_0_10px_rgba(30,107,255,0.5)] sm:h-10 sm:w-10"
            />
            <h2 className="font-display text-[1rem] tracking-[0.12em] text-white uppercase">
              {feature.title}
            </h2>
            <p className="mt-2 max-w-[15rem] text-[0.78rem] leading-relaxed text-silver/90 sm:text-[0.8rem]">
              {feature.description}
            </p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
