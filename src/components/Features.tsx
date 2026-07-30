"use client";

import { motion, useReducedMotion } from "framer-motion";
import { features } from "@/data/site";
import { FeatureIcon } from "@/components/icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Features() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-label="Event highlights"
      className="relative z-10 border-t border-white/5 bg-[#050608] px-6 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {features.map((feature, index) => (
            <motion.li
              key={feature.id}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.5,
                delay: reduceMotion ? 0 : index * 0.08,
                ease,
              }}
              className="flex flex-col items-center px-2 text-center"
            >
              <FeatureIcon
                id={feature.id}
                className="mb-4 h-9 w-9 text-cb-blue sm:h-10 sm:w-10"
              />
              <h2 className="font-display text-[1.05rem] tracking-[0.1em] text-white uppercase">
                {feature.title}
              </h2>
              <p className="mt-2.5 max-w-[15rem] text-[0.84rem] leading-relaxed text-silver/90">
                {feature.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
