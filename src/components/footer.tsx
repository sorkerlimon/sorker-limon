import Link from "next/link";
import { Container } from "@/components/container";
import { LogoMark } from "@/components/logo-mark";
import { site } from "@/data/site";

const footerNav = site.nav.filter((item) => item.label !== "Home");

export function Footer() {
  return (
    <footer className="border-t border-line bg-background-secondary/50 py-14">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex">
              <LogoMark variant="full" />
            </Link>
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
              {site.footer.blurb}
            </p>
          </div>
          <nav aria-label="Footer" className="lg:col-span-4 lg:justify-self-center">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-muted transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.cta.href} className="text-muted transition-colors hover:text-foreground">
                  Contact
                </a>
              </li>
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-4 text-sm lg:col-span-4 lg:justify-end">
            {site.socials.map((social) => (
              <li key={social.label}>
                {social.href ? (
                  <a href={social.href} className="text-muted hover:text-accent">
                    {social.label}
                  </a>
                ) : (
                  <span className="text-muted/60">{social.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.footer.year} {site.name}. All rights reserved.
          </p>
          <p>{site.footer.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
