import Link from "next/link";
import { BlogCover } from "@/components/blog/blog-cover";
import { PostSources } from "@/components/blog/post-sources";
import { formatPostDate } from "@/lib/format-date";
import type { PostMeta } from "@/lib/blog-types";

export function PostEnd({ post, related }: { post: PostMeta; related: PostMeta[] }) {
  return (
    <div className="max-w-[70ch]">
      <PostSources sources={post.sources} />
      <section className="mt-14" aria-label="Related posts">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Related posts</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`/blog/${item.slug}`} className="block overflow-hidden rounded-2xl border border-line hover:border-line-strong">
                <div className="aspect-[16/10]">
                  <BlogCover category={item.category} />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[11px] text-coral uppercase">{item.category}</p>
                  <p className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">{item.title}</p>
                  <p className="mt-2 font-mono text-[12px] text-muted">
                    {formatPostDate(item.date)} · {item.readingTime}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-12 rounded-2xl border border-line bg-[#070b12] p-6 text-[#f4f0e8]">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">
          Need AI agents or DevSecOps for your team?
        </h2>
        <p className="mt-3 text-[#f4f0e8]/75">I design the pipeline, the controls, and the agent that has to live with both.</p>
        <Link href="/#contact" className="mt-5 inline-flex h-11 items-center rounded-full bg-coral-strong px-5 text-sm font-medium text-white">
          Let{"'"}s talk
        </Link>
      </section>
    </div>
  );
}
