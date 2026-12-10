"use client";

import type { Category } from "@/data/projects";
import { categories } from "@/data/projects";
import { cn } from "@/lib/cn";

export function WorkFilters({
  value,
  onChange,
}: {
  value: Category;
  onChange: (category: Category) => void;
}) {
  return (
    <div role="tablist" aria-label="Project categories" className="mt-8 flex flex-wrap gap-2">
      {categories.map((category) => {
        const selected = value === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(category)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase",
              selected
                ? "border-coral-strong bg-coral-strong text-white"
                : "border-line text-muted hover:border-line-strong hover:text-foreground",
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
