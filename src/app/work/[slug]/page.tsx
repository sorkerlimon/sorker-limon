import type { Metadata } from "next";
import { Suspense } from "react";
import { WorkProjectContent } from "@/app/work/[slug]/work-project-content";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

/** Case studies are fully URL-specific; allow blocking navigations. */
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Work" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} · ${site.name}`,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} · ${site.name}`,
      description: project.summary,
    },
  };
}

function WorkProjectFallback() {
  return (
    <main id="content" className="pt-28 pb-20 sm:pt-32">
      <Container>
        <div className="h-8 w-40 animate-pulse rounded bg-white/10" />
        <div className="mt-6 h-12 w-3/4 max-w-xl animate-pulse rounded bg-white/10" />
        <div className="mt-4 h-20 max-w-2xl animate-pulse rounded bg-white/5" />
        <div className="mt-10 aspect-[16/10] max-w-3xl animate-pulse rounded-2xl bg-white/5" />
      </Container>
    </main>
  );
}

export default function WorkProjectPage({ params }: Props) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<WorkProjectFallback />}>
        <WorkProjectContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}
