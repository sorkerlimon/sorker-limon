import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={site.experience.eyebrow}
            title={site.experience.title}
            lede={site.experience.lede}
          />
        </Reveal>
        <ol className="mt-12 border-t border-line">
          {site.experience.items.map((item) => (
            <li
              key={`${item.year}-${item.title}`}
              className="grid gap-3 border-b border-line py-8 sm:grid-cols-12 sm:gap-8"
            >
              <p className="font-mono text-[12px] tracking-[0.08em] text-coral sm:col-span-3">
                {item.year}
              </p>
              <div className="sm:col-span-9">
                <h3 className="font-display text-2xl leading-snug font-semibold tracking-[-0.025em]">
                  {item.title}
                  <span className="text-muted"> · {item.place}</span>
                </h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
