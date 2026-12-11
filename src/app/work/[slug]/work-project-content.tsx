import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case/case-study";
import { getProject, projectNeighbors } from "@/data/projects";

export async function WorkProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = projectNeighbors(slug);
  return <CaseStudy project={project} prev={prev} next={next} showChrome={false} />;
}
