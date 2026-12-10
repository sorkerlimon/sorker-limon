import Link from "next/link";
import { ProjectCover } from "@/components/covers";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

export function WorkCard({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const lead = index === 0 && total > 1;

  return (
    <li
      className={cn(
        "min-w-0",
        total === 1 && "lg:col-span-12",
        total > 1 && lead && "lg:col-span-7 lg:row-span-2",
        total > 1 && !lead && (index === 1 || index === 2) && "lg:col-span-5",
        total > 1 && index > 2 && "lg:col-span-4",
      )}
    >
      <Link
        href={`/work/${project.slug}`}
        className={cn(
          "group flex h-full min-h-[24rem] flex-col overflow-hidden border border-line bg-card transition-colors hover:border-line-strong",
          lead && "lg:min-h-[40rem]",
        )}
      >
        <div className={cn("relative aspect-[16/10] shrink-0", lead && "lg:aspect-auto lg:min-h-[22rem] lg:flex-1")}>
          <ProjectCover cover={project.cover} title={project.title} />
          <p className="absolute right-3 bottom-3 font-display text-4xl leading-none font-bold tracking-[-0.04em] text-[#f4f0e8]">
            {project.metric}
          </p>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="font-mono text-[11px] tracking-[0.14em] text-coral uppercase">
            {project.category} · {project.year}
          </p>
          <h3 className="mt-3 font-display text-2xl leading-snug font-semibold tracking-[-0.03em] group-hover:text-coral">
            {project.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
          <p className="mt-4 font-mono text-[11px] tracking-wide text-muted uppercase">{project.metricLabel}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.stack.slice(0, 4).map((tag) => (
              <li key={tag} className="border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </li>
  );
}
