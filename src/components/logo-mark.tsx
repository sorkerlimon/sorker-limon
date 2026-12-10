"use client";

import { motion, MotionConfig } from "framer-motion";
import { useId, useState } from "react";
import { logoLetter, logoShield, logoTick } from "@/components/logo-paths";
import { cn } from "@/lib/cn";

export function LogoMark({
  variant = "mark",
  className,
}: {
  variant?: "mark" | "full";
  className?: string;
}) {
  const rawId = useId().replace(/:/g, "");
  const [hot, setHot] = useState(false);

  return (
    <MotionConfig reducedMotion="never">
      <span
        className={cn("intro-safe inline-flex items-center gap-2.5", className)}
        aria-label={variant === "mark" ? "MD Limon" : undefined}
        onMouseEnter={() => setHot(true)}
        onMouseLeave={() => setHot(false)}
      >
        <svg viewBox="0 0 32 32" className={cn("h-7 w-7 shrink-0 transition-[filter] duration-300", hot && "drop-shadow-[0_0_7px_rgba(255,107,74,0.8)]")} aria-hidden="true">
          <defs>
            <linearGradient id={rawId} x1="6" y1="8" x2="28" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ff6b4a" />
              <stop offset="1" stopColor="#ff9a7a" />
            </linearGradient>
          </defs>
          <motion.path
            d={logoShield}
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="0.75"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.35 }}
          />
          <motion.path
            d={logoLetter}
            fill="none"
            stroke={`url(#${rawId})`}
            strokeWidth="2.15"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d={logoTick}
            fill="none"
            stroke={`url(#${rawId})`}
            strokeWidth="2.15"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={hot ? { pathLength: 1, opacity: [1, 0.15, 1] } : { pathLength: 1, opacity: 1 }}
            transition={hot ? { duration: 0.45 } : { pathLength: { duration: 0.22, delay: 0.68 }, opacity: { duration: 0.2 } }}
          />
        </svg>
        {variant === "full" ? (
          <span className="min-w-0 text-left">
            <span className="block truncate font-display text-[15px] leading-none font-semibold tracking-[-0.03em]">
              MD Limon
            </span>
            <span className="mt-1 hidden font-mono text-[9px] leading-none tracking-widest text-current/65 lg:block">
              DEVSECOPS
            </span>
          </span>
        ) : null}
      </span>
    </MotionConfig>
  );
}
