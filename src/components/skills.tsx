import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={site.skills.eyebrow}
            title={site.skills.title}
            lede={site.skills.lede}
          />
        </Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {site.skills.groups.map((group) => (
            <div key={group.label}>
              <h3 className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                {group.label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line px-3 py-1.5 font-mono text-[12px] tracking-wide"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
