"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function HeroBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="absolute inset-0 origin-[50%_40%]"
        initial={false}
        animate={reduceMotion ? { scale: 1, y: 0 } : { scale: [1, 1.045], y: [0, -8] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 36, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
        }
      >
        {/* Mansion — left */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[62%]">
          <Image
            src="/scene-mansion.png"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 62vw"
            className="object-cover object-[42%_35%] opacity-75 md:opacity-85"
          />
          {!reduceMotion && <div className="mansion-glow" />}
        </div>

        {/* Golf — right */}
        <div className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
          <Image
            src="/scene-golf.png"
            alt=""
            fill
            priority
            sizes="55vw"
            className="object-cover object-[70%_45%] opacity-80"
          />
          {!reduceMotion && <div className="green-sunlight" />}
          <GolfOverlay reduceMotion={!!reduceMotion} />
        </div>

        {/* Mobile golf wash */}
        <div className="absolute inset-y-0 right-0 w-[48%] md:hidden">
          <Image
            src="/scene-golf.png"
            alt=""
            fill
            priority
            sizes="48vw"
            className="object-cover object-[75%_40%] opacity-50"
          />
        </div>

        {/* Pool layer — foreground left */}
        <div className="absolute bottom-0 left-0 h-[42%] w-full max-w-[720px] md:h-[38%] md:w-[48%]">
          <Image
            src="/scene-pool.png"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
            className="object-cover object-center opacity-70 mix-blend-screen md:opacity-80"
          />
          {!reduceMotion && <div className="pool-shimmer" />}
        </div>
      </motion.div>

      <div className="hero-overlay absolute inset-0" />
    </div>
  );
}

function GolfOverlay({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_62%,rgba(255,255,255,0.10),transparent_42%)]" />

      {/* CB flag */}
      <motion.div
        className="absolute top-[34%] right-[22%] origin-bottom"
        style={{ transformOrigin: "8px 56px" }}
        animate={reduceMotion ? undefined : { rotate: [-3, 3.5, -2.5, 3, -3] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <svg width="36" height="72" viewBox="0 0 36 72" fill="none">
          <path d="M8 6v58" stroke="#E8ECF2" strokeWidth="1.6" />
          <path
            d="M8 8c8 1.5 16 1 22 0-1.5 5-1.5 10 0 14-6-1-14-1.5-22 0V8Z"
            fill="#F5F7FA"
          />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#0B0C10"
            fontSize="7"
            fontFamily="Arial Black, Arial, sans-serif"
            fontWeight="700"
          >
            CB
          </text>
          <circle cx="8" cy="64" r="2.5" fill="#C8CDD4" opacity="0.85" />
        </svg>
      </motion.div>

      {/* Cup */}
      <div className="absolute right-[24%] bottom-[26%] h-3.5 w-3.5 rounded-full bg-[#0a0c10]/85 shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]" />

      {/* Ball rolls every ~15s */}
      {!reduceMotion && (
        <motion.div
          className="absolute right-[34%] bottom-[27%] h-3 w-3 rounded-full bg-[#F4F6F8] shadow-[0_0_12px_rgba(255,255,255,0.35)]"
          animate={{
            x: [0, 48, 56, 56],
            y: [0, -4, 2, 6],
            opacity: [0, 1, 1, 0],
            scale: [0.9, 1, 1, 0.75],
          }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            repeatDelay: 10.2,
            ease: "easeInOut",
            times: [0, 0.62, 0.82, 1],
          }}
        />
      )}
    </div>
  );
}
