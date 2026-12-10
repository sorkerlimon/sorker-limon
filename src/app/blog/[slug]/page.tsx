import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/blog/article-body";
import { PostAside } from "@/components/blog/post-aside";
import { PostEnd } from "@/components/blog/post-end";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import { getPost, getPosts, headingsFromMarkdown, relatedPosts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.seoTitle,
    description: post.excerpt,
    keywords: post.keywords,
    authors: [{ name: site.name, url: siteUrl }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.seoTitle,
      description: post.excerpt,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [site.name],
      tags: post.keywords,
    },
    twitter: { card: "summary_large_image", title: post.seoTitle, description: post.excerpt },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const headings = headingsFromMarkdown(post.content);
  const related = relatedPosts(post.slug, post.category);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.seoTitle,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.updated,
        author: { "@type": "Person", name: site.name, url: siteUrl },
        keywords: post.keywords.join(", "),
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}/blog/${post.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingProgress />
      <SiteHeader />
      <main id="content" className="pt-28 pb-20">
        <article className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:px-16">
          <div className="lg:col-span-5">
            <PostAside post={post} headings={headings} />
          </div>
          <div className="lg:col-span-7">
            <ArticleBody markdown={post.content} />
            <PostEnd post={post} related={related} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
