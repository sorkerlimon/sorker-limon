import type { Project } from "@/data/projects";

export function CaseMetrics({ project }: { project: Project }) {
  return (
    <section aria-label="Results at a glance" className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-3">
      {project.results.map((result) => (
        <div key={result.label} className="bg-card px-5 py-6">
          <p className="font-display text-3xl font-semibold tracking-[-0.03em]">{result.value}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{result.label}</p>
        </div>
      ))}
    </section>
  );
}
