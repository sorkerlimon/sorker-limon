import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Shared page shell — 1360px max width with equal side gutters. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}
