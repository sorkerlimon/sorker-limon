"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { HeroRotatingHeadline } from "@/components/hero-sentence";
import { HeroSubtext } from "@/components/hero-subtext";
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
      {/* Bottom-right anchored video — no stretch, clearance under navbar */}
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

      {/* Text veil only — keeps the right/face side clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(90deg,#080a0f_0%,rgba(8,10,15,0.92)_30%,rgba(8,10,15,0.35)_54%,transparent_72%)] max-lg:bg-[linear-gradient(180deg,rgba(8,10,15,0.5)_0%,rgba(8,10,15,0.78)_42%,rgba(8,10,15,0.94)_100%),linear-gradient(90deg,rgba(8,10,15,0.88)_0%,rgba(8,10,15,0.4)_50%,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-[linear-gradient(to_top,#080a0f,transparent)] sm:h-28"
      />

      <Container className="relative z-10 flex flex-1 flex-col justify-end pt-20 pb-5 sm:justify-center sm:pt-24 sm:pb-6 lg:pb-8">
        <div className="max-w-xl lg:max-w-[36rem]">
          <motion.p
            className="font-mono text-[13px] tracking-[0.16em] text-accent uppercase sm:text-[14px]"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {site.hero.eyebrow}
          </motion.p>
          <motion.h1
            className="mt-4 font-display text-[clamp(2.2rem,7.5vw,4.75rem)] leading-[0.96] font-bold tracking-[-0.045em] sm:mt-5"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroRotatingHeadline words={site.hero.rotatingWords} />
          </motion.h1>
          <HeroSubtext text={site.hero.description} />
          <motion.div
            className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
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
            className="mt-7 grid gap-3 border-t border-white/15 pt-5 sm:mt-8 sm:grid-cols-3 sm:gap-4 sm:pt-5"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34 }}
          >
            {site.hero.trust.map((item) => (
              <li key={item.label}>
                <p className="font-display text-[1.1rem] font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-1 text-[13px] leading-snug text-[#c8ced6] sm:text-[14px]">{item.label}</p>
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
