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
  const springX = useSpring(mx, { stiffness: 40, damping: 22, mass: 0.6 });
  const springY = useSpring(my, { stiffness: 40, damping: 22, mass: 0.6 });
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    if (reduceMotion) {
      mx.set(0);
      my.set(0);
    }
  }, [reduceMotion, mx, my]);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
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
        className="absolute inset-[-4%] will-change-transform"
        style={
          reduceMotion
            ? undefined
            : { x: parallaxX, y: parallaxY }
        }
      >
        <motion.div
          className="absolute inset-0 origin-center will-change-transform"
          initial={false}
          animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.05] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 32,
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
            quality={85}
            className="object-cover object-[50%_42%] sm:object-[50%_40%] lg:object-center"
          />
        </motion.div>
      </motion.div>

      {/* Soften embedded flyer text in the center while keeping scene edges */}
      <div className="hero-overlay absolute inset-0" />

      {/* Tasteful pool shimmer overlay (left-bottom) */}
      {!reduceMotion && (
        <>
          <div className="pool-shimmer absolute bottom-[8%] left-[2%] h-[28%] w-[42%] max-w-[520px] md:bottom-[10%] md:left-[4%] md:h-[26%] md:w-[36%]" />
          <div className="pool-light absolute bottom-[12%] left-[8%] h-[18%] w-[28%] max-w-[360px] md:left-[10%]" />
        </>
      )}

      {/* Separate golf ball overlay on the green (right) */}
      <GolfBallOverlay reduceMotion={!!reduceMotion} />
    </div>
  );
}

function GolfBallOverlay({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      {/* Soft local spotlight near the cup area — does not warp the photo */}
      <div className="absolute right-[18%] bottom-[22%] h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent_70%)] blur-[2px]" />

      {!reduceMotion && (
        <motion.div
          className="absolute right-[28%] bottom-[24%] h-2.5 w-2.5 rounded-full bg-[#F3F5F8] shadow-[0_0_10px_rgba(255,255,255,0.4)]"
          animate={{
            x: [0, 38, 46, 46],
            y: [0, -3, 2, 5],
            opacity: [0, 1, 1, 0],
            scale: [0.9, 1, 1, 0.72],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            repeatDelay: 9.5,
            ease: "easeInOut",
            times: [0, 0.58, 0.8, 1],
          }}
        />
      )}
    </div>
  );
}
