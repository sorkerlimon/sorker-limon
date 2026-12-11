import type { Project } from "@/data/projects";
import { WorkCard } from "./work-card";

export function WorkGrid({ projects }: { projects: Project[] }) {
  return (
    <ol className="mt-12 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-5">
      {projects.map((project, index) => (
        <WorkCard key={project.slug} project={project} index={index} />
      ))}
    </ol>
  );
}
