import { projectOgCard } from "@/components/og/project-card";
import { loadOgPhoto, ogContentType, ogSize, renderOg } from "@/lib/og";
import { getProject } from "@/data/projects";

export const alt = "MD Limon — work";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOg(
    projectOgCard({
      title: project?.title ?? "Selected work",
      metric: project?.category ?? "Work",
      metricLabel: project?.highlight ?? "MD Limon",
      photo: await loadOgPhoto(),
    }),
  );
}
