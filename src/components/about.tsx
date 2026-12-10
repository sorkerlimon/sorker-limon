import { AboutPortrait } from "@/components/about-portrait";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { site } from "@/data/site";

export function About() {
  const portrait = site.about.portrait.src;

  return (
    <section id="about" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#0c1828]">
              <AboutPortrait src={portrait} alt={site.about.portrait.alt} />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-coral uppercase">
              {site.about.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl">
              {site.about.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">{site.about.lede}</p>
            <div className="mt-5 max-w-xl space-y-4 leading-relaxed text-muted">
              {site.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Skills</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.about.skills.map((item) => (
                  <li key={item} className="border border-line px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              {site.about.stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-3xl leading-none font-semibold tracking-[-0.03em] sm:text-4xl">{stat.value}</dd>
                  <dt className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
