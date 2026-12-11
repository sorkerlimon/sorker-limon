"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Container } from "@/components/container";
import { CloseIcon, GitHubIcon, LinkedInIcon, MenuIcon } from "@/components/icons";
import { LogoMark } from "@/components/logo-mark";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

function sectionId(href: string) {
  const hash = href.split("#")[1];
  return hash ?? "";
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const marker = y + 140;
      let current = "top";
      for (const item of site.nav) {
        const id = sectionId(item.href);
        if (!id || id === "top") continue;
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) current = id;
      }
      setActive(current);
    };
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* No transform hide animation — keeps position:fixed relative to the viewport. */}
      <header id="top" className="pointer-events-none fixed inset-x-0 top-0 z-[60] pt-3 sm:pt-4">
        <Container className="pointer-events-auto">
          <div
            className={cn(
              "relative grid w-full grid-cols-[auto_1fr_auto] items-stretch gap-3 rounded-full border px-2.5 py-2 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 sm:px-3",
              scrolled
                ? "border-line bg-[#080a0f]/95 text-foreground shadow-[0_18px_50px_-28px_rgba(0,0,0,0.85)]"
                : "border-white/10 bg-[#080a0f]/55 text-foreground",
            )}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="relative z-10 flex h-full min-w-0 items-center"
            >
              <LogoMark variant="full" />
            </Link>

            <nav
              aria-label="Primary"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 items-center lg:flex"
            >
              <ul className="pointer-events-auto flex items-center">
                {site.nav.map((item) => {
                  const id = sectionId(item.href);
                  const isActive =
                    pathname === "/" && (id === "top" ? active === "top" : active === id);
                  return (
                    <li key={item.href} className="relative">
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-accent/15"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      ) : null}
                      <a
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => setActive(id || "top")}
                        className={cn(
                          "relative z-10 block rounded-full px-3 py-1.5 text-[13.5px] font-medium text-foreground/70 transition-colors hover:text-foreground",
                          isActive && "text-accent",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="relative z-10 col-start-3 flex h-full items-center justify-end gap-1.5 sm:gap-2">
              <p className="hidden items-center gap-2 text-[#d0d4db] xl:flex">
                <AvailabilityDot />
                <span className="font-mono text-[13px] tracking-[0.1em] uppercase">
                  {site.availability.label}
                </span>
              </p>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 text-foreground/75 transition-colors hover:border-white/30 hover:text-foreground lg:inline-flex"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/15 text-foreground/75 transition-colors hover:border-white/30 hover:text-foreground lg:inline-flex"
                aria-label="LinkedIn (update URL in site.ts)"
                title="Replace linkedinUrl in site.ts"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={site.cta.href}
                className="hidden h-10 items-center rounded-full bg-accent-strong px-4 text-[13.5px] font-semibold text-white hover:brightness-110 lg:inline-flex"
              >
                {site.cta.label}
              </a>
              <span className="lg:hidden" title={site.availability.label}>
                <AvailabilityDot label={site.availability.label} />
              </span>
              <button
                ref={menuButtonRef}
                type="button"
                className="grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
                aria-expanded={open}
                aria-controls={menuId}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            key="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[55] bg-[#080a0f]/96 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <nav aria-label="Mobile" className="flex h-full flex-col px-6 pt-28 pb-10">
              <ul className="flex flex-1 flex-col justify-center">
                {site.nav.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * index, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-baseline gap-4 border-b border-white/10 py-3 text-foreground"
                    >
                      <span className="font-mono text-xs text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-4xl leading-none font-semibold tracking-[-0.03em] sm:text-5xl">
                        {item.label}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 flex items-center gap-3">
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-foreground/80"
                  aria-label="GitHub"
                >
                  <GitHubIcon className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-foreground/80"
                  aria-label="LinkedIn (update URL in site.ts)"
                  title="Replace linkedinUrl in site.ts"
                >
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={site.cta.href}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-accent-strong text-[15px] font-semibold text-white"
                >
                  {site.cta.label}
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}

function AvailabilityDot({ label }: { label?: string }) {
  return (
    <span
      className="relative flex h-2 w-2"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-dot" />
      <span className="relative h-2 w-2 rounded-full bg-dot" />
    </span>
  );
}
