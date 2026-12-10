"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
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
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [introDone, setIntroDone] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const lastY = useRef(0);
  const menuId = useId();
  const onHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (!open) setHidden(y > lastY.current && y > 140);
      lastY.current = y;
      const marker = y + 140;
      let current = "";
      for (const item of site.nav) {
        const id = sectionId(item.href);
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
  }, [open]);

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

  const tone = onHero ? "text-[#f4f0e8]/80 hover:text-[#f4f0e8]" : "text-foreground/80 hover:text-foreground";

  return (
    <MotionConfig reducedMotion="never">
      <motion.header
        id="top"
        className="intro-safe fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden && !open ? "-150%" : 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: introDone ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[72rem] items-center gap-3 rounded-full border px-2.5 py-2 backdrop-blur-xl sm:px-3",
            onHero ? "border-white/25 bg-[#070b12]/82 text-[#f4f0e8]" : "border-line bg-background/88 text-foreground",
          )}
        >
          <Link href="/" onClick={() => setOpen(false)} className="min-w-0 pr-1">
            <LogoMark variant="full" />
          </Link>

          <nav aria-label="Primary" className="mx-auto hidden lg:block">
            <ul className="flex items-center">
              {site.nav.map((item) => {
                const id = sectionId(item.href);
                const isActive = item.href === "/blog" ? pathname.startsWith("/blog") : pathname === "/" && active === id;
                return (
                  <li key={item.href} className="relative">
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className={cn("absolute inset-0 rounded-full", onHero ? "bg-white/14" : "bg-foreground/10")}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => setActive(id)}
                      className={cn(
                        "relative z-10 block rounded-full px-3 py-1.5 text-[14.5px] font-medium",
                        tone,
                        isActive && (onHero ? "text-[#f4f0e8]" : "text-foreground"),
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <p className={cn("hidden items-center gap-2 lg:flex", onHero ? "text-[#f4f0e8]/85" : "text-foreground/80")}>
              <AvailabilityDot />
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase">Available for work</span>
            </p>
            <a
              href={site.cta.href}
              className="hidden h-10 items-center rounded-full bg-coral-strong px-4 text-[14px] font-medium text-white hover:brightness-110 lg:inline-flex"
            >
              {site.cta.label}
            </a>
            <span className="lg:hidden" title="Available for work">
              <AvailabilityDot label="Available for work" />
            </span>
            <button
              ref={menuButtonRef}
              type="button"
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border lg:hidden",
                onHero ? "border-white/25" : "border-line",
              )}
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => {
                if (open) {
                  setOpen(false);
                  menuButtonRef.current?.focus();
                } else {
                  setHidden(false);
                  setOpen(true);
                }
              }}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
          {open ? (
            <motion.div
              id={menuId}
              key="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-0 z-40 bg-[#070b12]/94 backdrop-blur-2xl lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <nav aria-label="Mobile" className="flex h-full flex-col justify-end px-6 pt-28 pb-10">
                <div className="mb-8">
                  <LogoMark variant="full" />
                </div>
                <ul className="flex flex-col">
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
                        className="flex items-baseline gap-4 border-b border-white/10 py-3 text-[#f4f0e8]"
                      >
                        <span className="font-mono text-xs text-[#f09988]">{String(index + 1).padStart(2, "0")}</span>
                        <span className="font-display text-5xl leading-none font-semibold tracking-[-0.03em]">{item.label}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <a
                  href={site.cta.href}
                  onClick={() => setOpen(false)}
                  className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-coral-strong text-[15px] font-medium text-white"
                >
                  {site.cta.label}
                </a>
              </nav>
            </motion.div>
          ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}

function AvailabilityDot({ label }: { label?: string }) {
  return (
    <span className="relative flex h-2 w-2" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#3ddc84]" />
      <span className="relative h-2 w-2 rounded-full bg-[#3ddc84]" />
    </span>
  );
}
