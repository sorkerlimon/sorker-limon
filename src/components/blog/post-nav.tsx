import Link from "next/link";
import type { PostMeta } from "@/lib/blog-types";

export function PostNav({ prev, next }: { prev?: PostMeta; next?: PostMeta }) {
  return (
    <nav aria-label="More notes" className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
      {prev ? (
        <Link href={`/blog/${prev.slug}`} className="border border-line p-5 hover:border-line-strong">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Previous</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">{prev.title}</p>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/blog/${next.slug}`} className="border border-line p-5 hover:border-line-strong sm:text-right">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Next</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">{next.title}</p>
        </Link>
      ) : null}
    </nav>
  );
}
