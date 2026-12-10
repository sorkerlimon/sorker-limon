import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";

export function AiAgents() {
  const project = getProject(site.agents.projectSlug);

  return (
    <section id="agents" className="scroll-mt-32 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={site.agents.eyebrow}
              title={site.agents.title}
              lede={site.agents.description}
            />
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {site.agents.areas.map((area, index) => (
                <li
                  key={area}
                  className="rounded-xl border border-line bg-card/70 px-4 py-3 text-sm leading-snug"
                >
                  <span className="font-mono text-[11px] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1 font-medium">{area}</p>
                </li>
              ))}
            </ol>
            {project ? (
              <div className="mt-8 rounded-2xl border border-line bg-card p-5">
                <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                  Related project
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                <div className="mt-5">
                  <ButtonLink href={`/work/${project.slug}`} size="sm">
                    View case study
                    <span aria-hidden="true">→</span>
                  </ButtonLink>
                </div>
              </div>
            ) : null}
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="rounded-2xl border border-line bg-[#0b1018] p-5 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                Conceptual architecture
              </p>
              <div className="mt-6 overflow-x-auto">
                <svg
                  viewBox="0 0 640 420"
                  className="mx-auto h-auto w-full min-w-[28rem] max-w-3xl"
                  role="img"
                  aria-label="AI agent security architecture flow"
                >
                  {site.agents.flow.map((label, index) => {
                    const y = 28 + index * 64;
                    return (
                      <g key={label}>
                        {index > 0 ? (
                          <line
                            className="agent-flow-line"
                            x1="320"
                            y1={y - 36}
                            x2="320"
                            y2={y - 8}
                            stroke="rgba(241,90,59,0.55)"
                            strokeWidth="2"
                          />
                        ) : null}
                        <rect
                          x="170"
                          y={y}
                          width="300"
                          height="44"
                          rx="12"
                          fill="#121720"
                          stroke={index === 3 ? "#f15a3b" : "rgba(245,243,239,0.16)"}
                          strokeWidth={index === 3 ? 1.5 : 1}
                        />
                        <circle
                          className="agent-node-glow"
                          cx="196"
                          cy={y + 22}
                          r="5"
                          fill="#f15a3b"
                          opacity={index === 3 ? 1 : 0.7}
                        />
                        <text
                          x="220"
                          y={y + 27}
                          fill="#f5f3ef"
                          fontFamily="ui-sans-serif, system-ui, sans-serif"
                          fontSize="15"
                          fontWeight="600"
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                A conceptual control path for agent systems. Capabilities shown here describe design
                focus areas, not unverified security guarantees.
              </p>
              <p className="mt-3">
                <Link
                  href="/#projects"
                  className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase"
                >
                  See related engineering work →
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
