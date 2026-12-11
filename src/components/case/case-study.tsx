import { CaseApproach } from "@/components/case/case-approach";
import { CaseArchitecture } from "@/components/case/case-architecture";
import { CaseHero } from "@/components/case/case-hero";
import { CaseMetrics } from "@/components/case/case-metrics";
import { CaseNav } from "@/components/case/case-nav";
import { Container } from "@/components/container";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import type { Project } from "@/data/projects";

export function CaseStudy({
  project,
  prev,
  next,
  showChrome = true,
}: {
  project: Project;
  prev?: Project;
  next?: Project;
  /** When false, parent route owns header/footer (instant-shell Suspense pattern). */
  showChrome?: boolean;
}) {
  const body = (
    <main id="content" className="pt-28 pb-20 sm:pt-32">
      <Container>
        <CaseHero project={project} />
        <CaseMetrics project={project} />
        <section className="mt-16 max-w-3xl">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Problem</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.problem}</p>
        </section>
        <CaseApproach steps={project.approach} />
        <CaseArchitecture items={project.architecture} />
        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Results</h2>
            <ul className="mt-4 space-y-3">
              {project.results.map((result) => (
                <li key={result.label} className="leading-relaxed">
                  <span className="font-display text-xl font-semibold">{result.value}</span>
                  <span className="text-muted"> — {result.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Learned</h2>
            <p className="mt-4 leading-relaxed text-muted">{project.learned}</p>
          </div>
        </section>
        <section className="mt-16">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <li key={tag} className="border border-line px-3 py-1.5 font-mono text-[12px] tracking-wide">
                {tag}
              </li>
            ))}
          </ul>
        </section>
        <section id="links" className="mt-16">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em]">Links</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex h-11 items-center rounded-full border border-line-strong px-4 text-sm font-medium hover:bg-card"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <CaseNav prev={prev} next={next} />
      </Container>
    </main>
  );

  if (!showChrome) return body;

  return (
    <>
      <SiteHeader />
      {body}
      <Footer />
    </>
  );
}
