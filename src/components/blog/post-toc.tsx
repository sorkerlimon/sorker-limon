"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Heading = { id: string; text: string; level: number };

export function PostToc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id ?? "");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const nodes = headings.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 1] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [headings]);

  return (
    <nav aria-label="On this page" className="mt-6">
      <button
        type="button"
        className="flex w-full items-center justify-between font-mono text-[11px] tracking-[0.14em] text-muted uppercase lg:hidden"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        On this page
        <span>{open ? "−" : "+"}</span>
      </button>
      <p className="hidden font-mono text-[11px] tracking-[0.14em] text-muted uppercase lg:block">On this page</p>
      <ol className={cn("mt-3 space-y-2", open ? "block" : "hidden lg:block")}>
        {headings.map((item) => (
          <li key={item.id} className={item.level === 3 ? "pl-3" : ""}>
            <a
              href={`#${item.id}`}
              className={cn("text-sm leading-snug", active === item.id ? "text-coral" : "text-muted hover:text-foreground")}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
