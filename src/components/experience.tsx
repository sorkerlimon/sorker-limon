import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-32 border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={site.experience.eyebrow} title={site.experience.title} />
        </Reveal>
        <ol className="relative mt-14 space-y-8 border-l border-line pl-8 sm:pl-10">
          {site.experience.items.map((item, index) => (
            <Reveal key={item.company} as="li" delay={0.05 * index}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[2.45rem] h-3.5 w-3.5 rounded-full border-2 border-accent bg-background sm:-left-[2.95rem]"
                />
                <article className="rounded-2xl border border-line bg-card p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                        {item.role}
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em]">
                        {item.company}
                      </h3>
                    </div>
                    {item.period ? (
                      <p className="font-mono text-[12px] tracking-[0.08em] text-muted">{item.period}</p>
                    ) : null}
                  </div>
                  <ul className="mt-6 space-y-2.5">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] tracking-wide text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
