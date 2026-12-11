"use client";

import { motion, useReducedMotion } from "framer-motion";

const ENTER_DELAY_S = 0.4;
const ENTER_MS = 500;

/** Single-color intro — no accent marks that read like links. */
export function HeroSubtext({ text }: { text: string }) {
  const reduce = useReducedMotion();

  return (
    <motion.p
      className="mt-5 max-w-[34rem] text-[17px] leading-relaxed text-[#c4c8d0] sm:mt-6 sm:text-[18px]"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_MS / 1000, delay: ENTER_DELAY_S, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {text}
    </motion.p>
  );
}
