import Link from "next/link";
import { BlogCover } from "@/components/blog/blog-cover";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { formatPostDate } from "@/lib/format-date";
import { getPosts } from "@/lib/posts";

export function Writing() {
  const posts = getPosts().slice(0, 3);

  return (
    <section id="writing" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Latest writing"
            title="Notes from the work."
            lede="Agents, security, pipelines, and the cost of running them. Each note keeps its sources."
          />
          <Link href="/blog" className="font-mono text-[12px] tracking-[0.14em] text-coral uppercase">
            All notes
          </Link>
        </div>
        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden border border-line bg-card hover:border-line-strong">
                <div className="min-h-36">
                  <BlogCover category={post.category} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-coral uppercase">{post.category}</p>
                  <h3 className="mt-3 font-display text-2xl leading-snug font-semibold tracking-[-0.03em] group-hover:text-coral">
                    {post.title}
                  </h3>
                  <p className="mt-auto pt-5 font-mono text-[12px] text-muted">
                    {formatPostDate(post.date)} · {post.readingTime}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
