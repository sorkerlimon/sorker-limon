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
  const lead = index === 0;
  const wide = index === 1 || index === 2;

  return (
    <li
      className={cn(
        "min-w-0",
        lead && "lg:col-span-7 lg:row-span-2",
        !lead && wide && "lg:col-span-5",
        !lead && !wide && "lg:col-span-4",
        total === 1 && "lg:col-span-12",
      )}
    >
      <Link
        href={`/work/${project.slug}`}
        className={cn(
          "group flex h-full min-h-[22rem] flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:border-accent/40 hover:shadow-[0_30px_80px_-48px_rgba(241,90,59,0.55)]",
          lead && "lg:min-h-[42rem]",
        )}
      >
        <div
          className={cn(
            "relative aspect-[16/10] shrink-0 overflow-hidden",
            lead && "lg:aspect-auto lg:min-h-[22rem] lg:flex-1",
          )}
        >
          <div className="h-full w-full transition duration-500 group-hover:scale-[1.03]">
            <ProjectCover cover={project.cover} title={project.title} />
          </div>
          <p className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/35 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#f5f3ef] uppercase backdrop-blur-md">
            {String(index + 1).padStart(2, "0")} · {project.category}
          </p>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl leading-snug font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent sm:text-3xl">
              {project.title}
            </h3>
            <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
              View case study →
            </span>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
          {project.highlight ? (
            <p className="mt-4 text-sm leading-relaxed text-foreground/80">{project.highlight}</p>
          ) : null}
          <ul className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.stack.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
          {project.externalUrl ? (
            <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
              External site available
            </p>
          ) : null}
        </div>
      </Link>
    </li>
  );
}
