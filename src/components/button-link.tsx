import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  onClick?: () => void;
  download?: boolean | string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      download={download}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition duration-200 motion-safe:active:scale-[0.98]",
        size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-6 text-[15px]",
        variant === "primary" &&
          "bg-accent-strong text-white shadow-[0_16px_40px_-18px_rgba(241,90,59,0.7)] hover:brightness-110",
        variant === "secondary" &&
          "border border-line-strong bg-white/[0.03] text-foreground hover:border-accent/50 hover:bg-white/[0.06]",
        variant === "ghost" && "text-foreground hover:text-accent",
        className,
      )}
    >
      {children}
    </a>
  );
}
