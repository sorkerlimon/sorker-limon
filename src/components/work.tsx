import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WorkGrid } from "@/components/work/work-grid";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export function Work() {
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="scroll-mt-32 border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={site.work.eyebrow}
            title={site.work.title}
            lede={site.work.lede}
          />
        </Reveal>
        <WorkGrid projects={featured} />
      </Container>
    </section>
  );
}
