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
    <MotionConfig reducedMotion="user">
      <span
        className={cn("inline-flex h-full items-center gap-2.5", className)}
        aria-label={variant === "mark" ? "MD Limon" : undefined}
        onMouseEnter={() => setHot(true)}
        onMouseLeave={() => setHot(false)}
      >
        <svg
          viewBox="0 0 32 32"
          className={cn(
            "block h-7 w-7 shrink-0 transition-[filter] duration-300",
            hot && "drop-shadow-[0_0_7px_rgba(241,90,59,0.75)]",
          )}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={rawId} x1="6" y1="8" x2="28" y2="26" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f15a3b" />
              <stop offset="1" stopColor="#ff8a6a" />
            </linearGradient>
          </defs>
          <motion.path
            d={logoShield}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="0.75"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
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
            transition={
              hot
                ? { duration: 0.45 }
                : { pathLength: { duration: 0.22, delay: 0.68 }, opacity: { duration: 0.2 } }
            }
          />
        </svg>
        {variant === "full" ? (
          <span className="truncate font-display text-[16px] leading-[1] font-semibold tracking-[-0.03em]">
            MD Limon
          </span>
        ) : null}
      </span>
    </MotionConfig>
  );
}
