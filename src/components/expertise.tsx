import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";

export function Expertise() {
  return (
    <section id="expertise" className="scroll-mt-32 border-t border-line bg-background-secondary/40 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={site.expertise.eyebrow} title={site.expertise.title} />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {site.expertise.cards.map((card, index) => (
            <Reveal key={card.title} delay={0.05 * index} as="article">
              <article className="group h-full rounded-2xl border border-line bg-card p-6 transition duration-300 hover:border-accent/45 hover:shadow-[0_24px_60px_-40px_rgba(241,90,59,0.55)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                      {card.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 place-items-center rounded-full border border-line font-mono text-[11px] tracking-wide text-muted transition group-hover:border-accent/50 group-hover:text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 max-w-md leading-relaxed text-muted">{card.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {card.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] tracking-wide text-muted transition group-hover:border-line-strong"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
