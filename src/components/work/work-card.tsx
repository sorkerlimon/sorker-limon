import Link from "next/link";
import { ProjectFlow } from "@/components/work/project-flow";
import type { Project } from "@/data/projects";

export function WorkCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <li className="min-w-0">
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:border-accent/40 hover:shadow-[0_30px_80px_-48px_rgba(241,90,59,0.55)]">
        <div className="relative shrink-0 border-b border-line bg-[#0b1018]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_180px_at_8%_0%,rgba(241,90,59,0.22),transparent_62%),radial-gradient(340px_220px_at_100%_100%,rgba(78,126,176,0.14),transparent_58%)]"
          />
          <p className="absolute top-3 left-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-black/50 font-mono text-[11px] tracking-[0.08em] text-[#f5f3ef] backdrop-blur-md">
            {String(index + 1).padStart(2, "0")}
          </p>
          <div className="relative z-10 pt-8">
            <ProjectFlow steps={project.architecture} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display text-2xl leading-snug font-semibold tracking-[-0.03em] text-foreground sm:text-[1.65rem]">
            {project.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[#c8ced6]">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-[#b8bec8]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 font-mono text-[13px] font-semibold tracking-[0.08em] text-accent uppercase underline-offset-4 transition hover:text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View case study
              <span aria-hidden="true">→</span>
            </Link>
            {project.externalUrl ? (
              <p className="mt-3 font-mono text-[11px] tracking-[0.12em] text-accent/80 uppercase">
                External site available
              </p>
            ) : null}
          </div>
        </div>
      </article>
    </li>
  );
}
