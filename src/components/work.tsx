import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { WorkGrid } from "@/components/work/work-grid";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={site.work.eyebrow} title={site.work.title} lede={site.work.lede} />
        <WorkGrid projects={projects} />
      </Container>
    </section>
  );
}
