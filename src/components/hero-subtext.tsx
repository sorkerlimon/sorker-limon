"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const ENTER_DELAY_S = 0.55;
const ENTER_MS = 500;
const UNDERLINE_MS = 400;

export function HeroSubtext({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [businessOn, setBusinessOn] = useState(Boolean(reduce));
  const [workflowsOn, setWorkflowsOn] = useState(Boolean(reduce));

  useEffect(() => {
    if (reduce) {
      setBusinessOn(true);
      setWorkflowsOn(true);
      return;
    }

    let second = 0;
    const first = window.setTimeout(() => {
      setBusinessOn(true);
      second = window.setTimeout(() => setWorkflowsOn(true), UNDERLINE_MS);
    }, ENTER_DELAY_S * 1000 + ENTER_MS);

    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
    };
  }, [reduce]);

  // Expected copy: "... automate business workflows."
  const marker = "business workflows";
  const index = text.indexOf(marker);
  const before = index >= 0 ? text.slice(0, index) : text;
  const after = index >= 0 ? text.slice(index + marker.length) : "";

  return (
    <motion.p
      className="mt-6 max-w-[520px] text-[18px] leading-relaxed text-[#c4c8d0] sm:text-[19px]"
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: ENTER_MS / 1000, delay: ENTER_DELAY_S, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {index >= 0 ? (
        <>
          {before}
          <HeroMark active={businessOn} instant={Boolean(reduce)}>
            business
          </HeroMark>{" "}
          <HeroMark active={workflowsOn} instant={Boolean(reduce)}>
            workflows
          </HeroMark>
          {after}
        </>
      ) : (
        text
      )}
    </motion.p>
  );
}

function HeroMark({
  children,
  active,
  instant,
}: {
  children: string;
  active: boolean;
  instant: boolean;
}) {
  return (
    <span
      className={cn("hero-mark", active && "is-on", instant && "hero-mark-instant")}
    >
      {children}
    </span>
  );
}
