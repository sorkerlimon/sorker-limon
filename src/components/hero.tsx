"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { HeroHeadline } from "@/components/hero-sentence";
import { site } from "@/data/site";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const cvHref = site.hero.cvPath || site.hero.secondaryCta.href;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (reduce) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.15 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <section className="relative flex w-full flex-1 flex-col overflow-x-clip bg-[#080a0f] text-foreground">
      {/* Full-bleed media layer — outside the navbar max-width container */}
      <div className="hero-video-shell pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/hero-poster.jpg"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Left veil: readable copy + hide network lines behind text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,#080a0f_0%,rgba(8,10,15,0.97)_22%,rgba(8,10,15,0.78)_40%,rgba(8,10,15,0.35)_55%,transparent_70%)] max-lg:bg-[linear-gradient(180deg,rgba(8,10,15,0.5)_0%,rgba(8,10,15,0.82)_38%,rgba(8,10,15,0.96)_100%),linear-gradient(90deg,rgba(8,10,15,0.9)_0%,rgba(8,10,15,0.45)_50%,transparent_78%)]"
      />
      <div aria-hidden="true" className="hero-network-dim pointer-events-none absolute inset-0 z-[1]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-[linear-gradient(to_top,#080a0f,transparent)] sm:h-28"
      />

      {/* Text stays on the same max-width gutters as the navbar */}
      <Container className="relative z-10 flex flex-1 flex-col justify-end pt-20 pb-5 sm:justify-center sm:pt-24 sm:pb-6 lg:pb-8">
        <div className="min-w-0 max-w-xl lg:max-w-[38rem] xl:max-w-[40rem]">
          <motion.p
            className="font-mono text-[13px] tracking-[0.16em] text-accent uppercase sm:text-[14px]"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {site.hero.eyebrow}
          </motion.p>
          <motion.h1
            className="mt-4 font-display text-[clamp(2rem,5.6vw,3.85rem)] leading-[1.05] font-bold tracking-[-0.04em] sm:mt-5"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroHeadline
              before={site.hero.headline.before}
              highlight={site.hero.headline.highlight}
              after={site.hero.headline.after}
            />
          </motion.h1>
          <motion.div
            className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
          >
            <ButtonLink href={site.hero.primaryCta.href} className="min-h-12 w-full sm:w-auto">
              {site.hero.primaryCta.label}
              <span aria-hidden="true">→</span>
            </ButtonLink>
            <ButtonLink
              href={cvHref}
              variant="secondary"
              className="min-h-12 w-full border-white/25 bg-white/[0.04] text-foreground sm:w-auto"
              download="MD_Limon.pdf"
            >
              {site.hero.secondaryCta.label}
            </ButtonLink>
          </motion.div>
          <motion.ul
            className="mt-6 inline-grid w-fit grid-flow-col auto-cols-max gap-x-3 border-t border-white/15 pt-4 sm:mt-7 sm:gap-x-8 sm:pt-5"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
          >
            {site.hero.trust.map((item) => (
              <li key={item.label}>
                <p className="font-display text-[0.95rem] font-semibold tracking-[-0.02em] whitespace-nowrap text-foreground sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug whitespace-nowrap text-[#c8ced6] sm:text-[14px]">
                  {item.label}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
