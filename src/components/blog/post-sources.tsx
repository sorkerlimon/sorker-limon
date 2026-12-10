import type { PostSource } from "@/lib/blog-types";

export function PostSources({ sources }: { sources: PostSource[] }) {
  return (
    <section className="mt-14 border-t border-line pt-8">
      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Sources</h2>
      <ol className="mt-5 space-y-4">
        {sources.map((source) => (
          <li key={source.href} className="border border-line bg-card px-4 py-3">
            <a href={source.href} className="font-medium underline decoration-coral/40 underline-offset-4">
              {source.label}
            </a>
            <p className="mt-1 truncate font-mono text-[12px] text-muted">{source.href}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
