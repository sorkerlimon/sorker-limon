import Link from "next/link";
import type { Project } from "@/data/projects";

export function CaseNav({ prev, next }: { prev?: Project; next?: Project }) {
  return (
    <nav aria-label="More projects" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
      {prev ? (
        <Link href={`/work/${prev.slug}`} className="border border-line p-5 hover:border-line-strong">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Previous</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">{prev.title}</p>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/work/${next.slug}`} className="border border-line p-5 text-left hover:border-line-strong sm:text-right">
          <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Next</p>
          <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">{next.title}</p>
        </Link>
      ) : null}
    </nav>
  );
}
