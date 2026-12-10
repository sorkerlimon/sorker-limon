import Link from "next/link";
import { Container } from "@/components/container";
import { LogoMark } from "@/components/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container>
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex">
              <LogoMark variant="full" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">{site.footer.blurb}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-muted transition-colors hover:text-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.cta.href}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {site.cta.label}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.footer.year} {site.name}
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <a href={`mailto:${site.email}`} className="hover:text-foreground">
              {site.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>{site.location}</span>
            <span aria-hidden="true">·</span>
            <ThemeToggle />
          </p>
        </div>
        {site.socials.length > 0 ? (
          <ul className="mt-4 flex gap-4 text-sm">
            {site.socials.map((social) => (
              <li key={social.label}>
                {social.href ? (
                  <a href={social.href} className="text-muted hover:text-foreground">
                    {social.label}
                  </a>
                ) : (
                  <span className="text-muted">{social.label}</span>
                )}
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </footer>
  );
}
