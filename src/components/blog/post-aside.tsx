import { BlogCover } from "@/components/blog/blog-cover";
import { PostToc } from "@/components/blog/post-toc";
import { ShareRow } from "@/components/blog/share-row";
import { formatPostDate } from "@/lib/format-date";
import type { PostMeta } from "@/lib/blog-types";
import { site } from "@/data/site";

type Heading = { id: string; text: string; level: number };

export function PostAside({ post, headings }: { post: PostMeta; headings: Heading[] }) {
  return (
    <header className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
      <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line">
        <BlogCover category={post.category} />
      </div>
      <p className="mt-5 font-mono text-[11px] tracking-[0.16em] text-coral uppercase">{post.category}</p>
      <p className="mt-2 font-mono text-[12px] text-muted">
        <time dateTime={post.updated}>Updated {formatPostDate(post.updated)}</time>
        <span> · {post.readingTime}</span>
      </p>
      <h1 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.035em] lg:text-5xl">
        {post.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{post.excerpt}</p>
      <section className="mt-6 rounded-2xl border border-line bg-card p-4" aria-label="Key takeaways">
        <h2 className="font-mono text-[11px] tracking-[0.14em] text-coral uppercase">Key takeaways</h2>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed">
          {post.takeaways.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <div className="mt-6 flex items-center gap-3">
        {/* Local portrait. next/image is unnecessary for a single avatar. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-limon.jpg"
          alt="Portrait of MD Limon"
          width={44}
          height={44}
          className="h-11 w-11 rounded-full object-cover"
        />
        <p className="text-sm">
          <span className="font-semibold">{site.name}</span>
          <span className="block text-muted">DevSecOps Engineer</span>
        </p>
      </div>
      <ShareRow title={post.title} slug={post.slug} />
      <PostToc headings={headings} />
    </header>
  );
}
