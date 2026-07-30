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
      className="relative z-10 mx-auto w-full max-w-6xl px-6 py-8 lg:py-6"
    >
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
        {features.map((feature, index) => (
          <motion.li
            key={feature.id}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.6,
              delay: reduceMotion ? 0 : 0.08 + index * 0.1,
              ease,
            }}
            className="group relative flex flex-col items-center px-3 text-center lg:px-5"
          >
            {index > 0 && (
              <span
                aria-hidden
                className="absolute top-1 bottom-1 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/20 to-transparent lg:block"
              />
            )}
            <FeatureIcon
              id={feature.id}
              className="mb-3 h-10 w-10 text-cb-blue transition-[filter,transform] duration-300 group-hover:scale-[1.04] group-hover:drop-shadow-[0_0_10px_rgba(30,107,255,0.55)]"
            />
            <h2 className="font-display text-[1.05rem] tracking-[0.12em] text-white uppercase transition-colors duration-300 group-hover:text-cb-blue">
              {feature.title}
            </h2>
            <p className="mt-2 max-w-[15.5rem] text-[0.8rem] leading-relaxed text-silver/90">
              {feature.description}
            </p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
