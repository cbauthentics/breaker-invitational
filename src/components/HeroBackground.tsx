"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, type PointerEvent } from "react";

export function HeroBackground() {
  const reduceMotion = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 28, damping: 26, mass: 0.8 });
  const springY = useSpring(my, { stiffness: 28, damping: 26, mass: 0.8 });
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    if (reduceMotion) {
      mx.set(0);
      my.set(0);
    }
  }, [reduceMotion, mx, my]);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    mx.set((event.clientX - left) / width - 0.5);
    my.set((event.clientY - top) / height - 0.5);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden lg:pointer-events-auto"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-hidden
    >
      <motion.div
        className="absolute inset-[-2%] will-change-transform"
        style={reduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
      >
        <motion.div
          className="absolute inset-0 origin-center will-change-transform"
          initial={false}
          animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.025] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 40,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }
          }
        >
          <Image
            src="/hero-background.jpg"
            alt="Luxury mansion with pool beside a night golf green for The Breaker Invitational"
            fill
            priority
            sizes="100vw"
            quality={95}
            className="object-cover object-[46%_38%] sm:object-[48%_40%] lg:object-[50%_42%]"
          />
        </motion.div>
      </motion.div>

      <div className="hero-overlay absolute inset-0" />

      {!reduceMotion && (
        <div className="pool-shimmer absolute bottom-[11%] left-[6%] h-[16%] w-[26%] max-w-[280px] sm:left-[8%] sm:w-[22%] md:bottom-[13%] md:left-[9%] md:h-[15%] md:w-[20%]" />
      )}

      <GolfBallOverlay reduceMotion={!!reduceMotion} />
    </div>
  );
}

function GolfBallOverlay({ reduceMotion }: { reduceMotion: boolean }) {
  if (reduceMotion) return null;

  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      <motion.div
        className="absolute right-[27%] bottom-[24.5%] h-2 w-2 rounded-full bg-[#F2F4F7] shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
        animate={{
          x: [0, 34, 42, 42],
          y: [0, -2, 1, 2],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          repeatDelay: 8.5,
          ease: [0.25, 0.1, 0.25, 1],
          times: [0, 0.62, 0.82, 1],
        }}
      />
    </div>
  );
}
