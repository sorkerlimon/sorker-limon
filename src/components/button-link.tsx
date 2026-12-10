import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  tone = "default",
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
  tone?: "default" | "onDark";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition duration-200 motion-safe:active:scale-[0.98]",
        size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-6 text-[15px]",
        variant === "primary" &&
          "bg-coral-strong text-white shadow-[0_12px_30px_-16px_var(--coral-strong)] hover:brightness-110",
        variant === "secondary" &&
          tone === "onDark" &&
          "border border-white/35 bg-white/5 text-white hover:bg-white/10",
        variant === "secondary" &&
          tone !== "onDark" &&
          "border border-line-strong bg-transparent text-foreground hover:bg-card",
        className,
      )}
    >
      {children}
    </a>
  );
}
