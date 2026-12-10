import Link from "next/link";
import { BlogCover } from "@/components/blog/blog-cover";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";
import { formatPostDate } from "@/lib/format-date";
import { getPosts } from "@/lib/posts";

export function Writing() {
  const posts = getPosts().slice(0, 6);

  return (
    <section id="insights" className="scroll-mt-32 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow={site.insights.eyebrow}
              title={site.insights.title}
              lede={site.insights.lede}
            />
          </Reveal>
          <Reveal>
            <Link
              href="/blog"
              className="font-mono text-[12px] tracking-[0.14em] text-accent uppercase transition hover:text-foreground"
            >
              All articles →
            </Link>
          </Reveal>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.slug} as="li" delay={0.04 * index}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:border-accent/40"
              >
                <div className="min-h-36 overflow-hidden">
                  <div className="transition duration-500 group-hover:scale-[1.03]">
                    <BlogCover category={post.category} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                    {post.category}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-snug font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                  <p className="mt-auto pt-5 font-mono text-[12px] text-muted">
                    {formatPostDate(post.date)} · {post.readingTime}
                  </p>
                  <span className="mt-3 font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                    Read article →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
