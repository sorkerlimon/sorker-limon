import { Container } from "@/components/container";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line bg-[#070b12] py-24 text-[#f4f0e8] sm:py-32">
      <Container>
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#f09988] uppercase">
          {site.contact.eyebrow}
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-[clamp(3.2rem,8vw,6.5rem)] leading-[0.98] font-bold tracking-[-0.035em]">
          {site.contact.title}
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-[#f4f0e8]/70">{site.contact.lede}</p>
        <div className="mt-12 flex flex-col gap-8 border-t border-white/15 pt-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#f4f0e8]/50 uppercase">
              {site.contact.emailLabel}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 block font-display text-2xl leading-tight font-semibold tracking-[-0.025em] underline decoration-[#f09988]/50 underline-offset-4 sm:text-3xl"
            >
              {site.email}
            </a>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#f4f0e8]/50 uppercase">
              {site.contact.socialLabel}
            </p>
            <ul className="mt-3 space-y-2">
              {site.socials.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} className="text-[#f4f0e8] underline-offset-4 hover:underline">
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-[#f4f0e8]/80">{item.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
