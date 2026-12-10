"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const HOLD_MS = 2500;
const TRANSITION_S = 0.35;

export function HeroRotatingHeadline({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const word = words[index] ?? words[0] ?? "";
  const label = `${word}.`;

  useEffect(() => {
    if (reduce || words.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, [reduce, words]);

  const reducedLabel = `${words.includes("Automate") ? "Automate" : word}.`;

  return (
    <span className="block whitespace-nowrap">
      <span className="sr-only">{`I ${words.join(", ")}`}</span>
      <span aria-hidden="true" className="inline-flex items-baseline whitespace-nowrap">
        <span className="text-foreground">I&nbsp;</span>
        {reduce ? (
          <span className="text-accent">{reducedLabel}</span>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={label}
              className="inline-block whitespace-nowrap text-accent"
              initial={{ opacity: 0, y: "0.28em" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "-0.22em" }}
              transition={{ duration: TRANSITION_S, ease: [0.22, 1, 0.36, 1] }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </span>
  );
}
