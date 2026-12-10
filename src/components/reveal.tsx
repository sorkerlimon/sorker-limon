import type { ReactNode } from "react";

/**
 * Layout wrapper only. Content is visible in the HTML.
 * An earlier version set opacity to 0 until whileInView fired. With
 * prefers-reduced-motion (common on Windows when animation effects are off)
 * Framer Motion skips that transition and the section stays invisible.
 */
export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
