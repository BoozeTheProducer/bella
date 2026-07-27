"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { bebasNeue } from "@/lib/fonts";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

type Phase = "idle" | "fly" | "land" | "done";

const shieldVariants: Variants = {
  idle: { scale: 0.6, rotate: -360, opacity: 0 },
  fly: {
    scale: 1.1,
    rotate: -32,
    opacity: 1,
    transition: {
      scale: {
        type: "spring",
        stiffness: 210,
        damping: 21,
        mass: 0.9,
      },
      rotate: {
        type: "spring",
        stiffness: 88,
        damping: 17,
        mass: 1.05,
      },
      opacity: { duration: 0.34, ease: EASE },
    },
  },
  land: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: {
      scale: {
        type: "spring",
        stiffness: 360,
        damping: 23,
        mass: 0.85,
      },
      rotate: {
        type: "spring",
        stiffness: 130,
        damping: 19,
      },
    },
  },
  done: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: { duration: 0 },
  },
};

const lineVariants: Variants = {
  hidden: { opacity: 0, scaleX: 0.35 },
  flash: {
    opacity: [0, 1, 0.45],
    scaleX: [0.35, 1, 1],
    transition: {
      type: "tween",
      duration: 0.38,
      times: [0, 0.28, 1],
      ease: EASE,
    },
  },
  settled: { opacity: 0.45, scaleX: 1, transition: { duration: 0 } },
};

const textVariants: Variants = {
  hidden: { scale: 0.75, opacity: 0 },
  pop: {
    scale: [0.82, 1.04, 1],
    opacity: 1,
    transition: {
      type: "tween",
      duration: 0.32,
      times: [0, 0.55, 1],
      ease: EASE,
    },
  },
  settled: { scale: 1, opacity: 1, transition: { duration: 0 } },
};

const glowVariants: Variants = {
  hidden: { opacity: 0 },
  flash: {
    opacity: [0, 0.85, 0],
    transition: {
      type: "tween",
      duration: 0.2,
      times: [0, 0.35, 1],
      ease: "easeOut",
    },
  },
  settled: { opacity: 0, transition: { duration: 0 } },
};

export function BroadcastVsEmblem() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);
  const isInView = useInView(wrapRef, { once: true, margin: "-8%" });
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    setPhase("fly");

    const landTimer = window.setTimeout(() => setPhase("land"), 620);
    const doneTimer = window.setTimeout(() => setPhase("done"), 1080);

    return () => {
      window.clearTimeout(landTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isInView]);

  const isImpact = phase === "land" || phase === "done";
  const isSettled = phase === "done";

  return (
    <div ref={wrapRef} className="broadcast-vs-emblem" aria-hidden="true">
      <motion.div
        className="broadcast-vs-glow"
        variants={glowVariants}
        initial="hidden"
        animate={
          isSettled ? "settled" : isImpact ? "flash" : "hidden"
        }
      />
      <motion.div
        className="broadcast-vs-shield"
        variants={shieldVariants}
        initial="idle"
        animate={phase === "idle" ? "idle" : phase}
      >
        <motion.div
          className="broadcast-vs-shield__line"
          variants={lineVariants}
          initial="hidden"
          animate={
            isSettled ? "settled" : isImpact ? "flash" : "hidden"
          }
        />
        <motion.span
          className={`broadcast-vs-text ${bebasNeue.className}`}
          variants={textVariants}
          initial="hidden"
          animate={
            isSettled ? "settled" : isImpact ? "pop" : "hidden"
          }
        >
          VS
        </motion.span>
      </motion.div>
    </div>
  );
}
