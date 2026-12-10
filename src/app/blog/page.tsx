import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/blog-index";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on AI agents, DevSecOps, cloud cost, evals, and the EU AI Act from MD Limon.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: `Blog · ${site.name}`,
    description: "Notes on AI agents, DevSecOps, cloud cost, evals, and the EU AI Act from MD Limon.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog · ${site.name}`,
    description: "Notes on AI agents, DevSecOps, cloud cost, evals, and the EU AI Act from MD Limon.",
  },
};

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="pt-28 pb-20">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <p className="font-mono text-[11px] tracking-[0.18em] text-coral uppercase">Blog</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl">
            Notes from the work.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Current writing on agents in production, pipeline security, cost, evals, and the rules that now apply.
          </p>
          <BlogIndex posts={getPosts()} />
        </div>
      </main>
      <Footer />
    </>
  );
}
