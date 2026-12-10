import { AboutPortrait } from "@/components/about-portrait";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { site } from "@/data/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-32 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionHeading eyebrow={site.about.eyebrow} title={site.about.title} />
            <div className="mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {site.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ol className="mt-10 grid gap-4 sm:grid-cols-3">
              {site.about.focus.map((item) => (
                <li key={item.title} className="rounded-2xl border border-line bg-card p-4">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-accent">{item.index}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.08}>
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[1.5rem] border border-line bg-[#0c121c] lg:ml-auto lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(360px_220px_at_80%_15%,rgba(241,90,59,0.25),transparent_60%),linear-gradient(180deg,transparent_60%,rgba(8,10,15,0.55))]"
              />
              <AboutPortrait src={site.about.portrait.src} alt={site.about.portrait.alt} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
