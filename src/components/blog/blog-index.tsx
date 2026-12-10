"use client";

import { useState } from "react";
import { PostCard } from "@/components/blog/post-card";
import { blogCategories, type PostMeta } from "@/lib/blog-types";
import { cn } from "@/lib/cn";

const filters = ["All", ...blogCategories] as const;

export function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? posts : posts.filter((post) => post.category === filter);
  const [featured, ...rest] = visible;

  return (
    <div>
      <div role="tablist" aria-label="Post categories" className="mt-8 flex flex-wrap gap-2">
        {filters.map((category) => {
          const selected = filter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(category)}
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
      {featured ? (
        <div className="mt-8">
          <PostCard post={featured} featured />
        </div>
      ) : (
        <p className="mt-8 text-muted">No notes in this category yet.</p>
      )}
      {rest.length > 0 ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
