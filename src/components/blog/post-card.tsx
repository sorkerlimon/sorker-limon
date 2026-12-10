import Link from "next/link";
import { BlogCover } from "@/components/blog/blog-cover";
import type { PostMeta } from "@/lib/blog-types";
import { formatPostDate } from "@/lib/format-date";

export function PostCard({ post, featured = false }: { post: PostMeta; featured?: boolean }) {
  return (
    <article className={featured ? "lg:col-span-12" : ""}>
      <Link
        href={`/blog/${post.slug}`}
        className={
          featured
            ? "group grid h-full overflow-hidden rounded-2xl border border-line bg-card hover:border-line-strong lg:grid-cols-12"
            : "group flex h-full flex-col overflow-hidden border border-line bg-card hover:border-line-strong"
        }
      >
        <div className={featured ? "aspect-[16/10] lg:col-span-7" : "min-h-44"}>
          <BlogCover category={post.category} />
        </div>
        <div className={featured ? "flex flex-col justify-center p-6 sm:p-8 lg:col-span-5" : "flex flex-1 flex-col p-5 sm:p-6"}>
          <p className="font-mono text-[11px] tracking-[0.14em] text-coral uppercase">{post.category}</p>
          <h2 className="mt-3 font-display text-2xl leading-snug font-semibold tracking-[-0.03em] group-hover:text-coral sm:text-3xl">
            {post.title}
          </h2>
          <p className="mt-3 leading-relaxed text-muted">{post.excerpt}</p>
          <p className="mt-5 font-mono text-[12px] tracking-wide text-muted">
            {formatPostDate(post.date)} · {post.readingTime}
          </p>
        </div>
      </Link>
    </article>
  );
}
