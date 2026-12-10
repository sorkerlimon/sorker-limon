import type { Project } from "@/data/projects";
import { WorkCard } from "./work-card";

export function WorkGrid({ projects }: { projects: Project[] }) {
  return (
    <ol className="mt-12 grid gap-4 lg:grid-cols-12">
      {projects.map((project, index) => (
        <WorkCard key={project.slug} project={project} index={index} total={projects.length} />
      ))}
    </ol>
  );
}
