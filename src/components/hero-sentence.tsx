"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";

const wordMotion = {
  initial: { opacity: 0, y: "0.45em", filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
  exit: { opacity: 0, y: "-0.35em", filter: "blur(6px)", transition: { duration: 0.22 } },
};

export function HeroSentence({
  before,
  after,
  words,
  word,
}: {
  before: string;
  after: string;
  words: string[];
  word: string;
}) {
  const spoken = `${before} ${word} ${after}`;

  return (
    <span className="block">
      <span className="sr-only">{spoken}</span>
      <span aria-hidden="true" className="block">
        <span className="hero-line block sm:whitespace-nowrap">
          <span>{before}</span> <WordSlot words={words} word={word} />
        </span>{" "}
        <span className="hero-line block">{after}</span>
      </span>
    </span>
  );
}

function WordSlot({ word }: { words: string[]; word: string }) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  // Measure the CURRENT word only, so the slot hugs it and the following text
  // sits exactly one normal space after it.
  useLayoutEffect(() => {
    const node = measureRef.current;
    if (!node) return;
    const update = () => setWidth(node.getBoundingClientRect().width);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    document.fonts?.ready.then(update).catch(() => undefined);
    return () => observer.disconnect();
  }, [word]);

  return (
    <motion.span
      className="relative inline-block align-baseline whitespace-nowrap"
      initial={false}
      animate={width === null ? undefined : { width }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {/* Invisible in-flow copy of the current word: gives height + baseline (and the
          natural width before hydration / without JS). */}
      <span aria-hidden="true" className="invisible">
        {word}
      </span>
      {/* Out-of-flow measurer with the same inherited font classes. */}
      <span ref={measureRef} aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0">
        {word}
      </span>
      <AnimatePresence mode="wait">
        <motion.span key={word} className="absolute top-0 left-0 text-coral" {...wordMotion}>
          {word}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
