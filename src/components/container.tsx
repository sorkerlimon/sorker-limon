import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Edge-to-edge page gutter. Sections are not boxed in a centered column. */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("w-full px-5 sm:px-10 lg:px-16", className)}>{children}</div>;
}
