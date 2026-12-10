import Link from "next/link";
import { ProjectCover } from "@/components/covers";
import type { Project } from "@/data/projects";

export function CaseHero({ project }: { project: Project }) {
  return (
    <header className="grid items-end gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
          {project.category}
          {project.year ? ` · ${project.year}` : ""}
        </p>
        <h1 className="mt-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{project.summary}</p>
        {project.highlight ? (
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/80">{project.highlight}</p>
        ) : null}
        <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
          <div>
            <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Role</dt>
            <dd className="mt-2 font-display text-xl font-semibold">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Focus</dt>
            <dd className="mt-2 font-display text-xl font-semibold">{project.category}</dd>
          </div>
        </dl>
      </div>
      <div className="lg:col-span-7">
        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line">
          <ProjectCover cover={project.cover} title={project.title} />
        </div>
      </div>
      <p className="lg:col-span-12">
        <Link href="/#projects" className="font-mono text-[12px] tracking-[0.12em] text-accent uppercase">
          ← Back to projects
        </Link>
      </p>
    </header>
  );
}
