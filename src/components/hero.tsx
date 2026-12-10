"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HeroSentence } from "@/components/hero-sentence";
import { site } from "@/data/site";

const sentences = site.hero.sentences;
const HOLD_MS = 1800;
const tools = ["AWS", "Kubernetes", "Terraform", "GitHub Actions", "Python"];
const rise = { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const };

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cursor, setCursor] = useState({ sentence: 0, word: 0 });
  const active = sentences[cursor.sentence] ?? sentences[0];
  const coral = active?.words[cursor.word] ?? active?.words[0] ?? "";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motionQuery.matches) {
        video.pause();
        return;
      }
      const box = video.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) void video.play().catch(() => undefined);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || motionQuery.matches) return;
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.15 },
    );
    sync();
    observer.observe(video);
    motionQuery.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCursor((current) => {
        const sentence = sentences[current.sentence];
        if (!sentence) return current;
        if (current.word + 1 < sentence.words.length) return { ...current, word: current.word + 1 };
        return { sentence: (current.sentence + 1) % sentences.length, word: 0 };
      });
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#070b12] text-[#f4f0e8]">
      <MotionConfig reducedMotion="never">
        <motion.div
          className="intro-safe absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <video
            ref={videoRef}
            className="hero-video h-full w-full"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/hero-poster.jpg"
            aria-hidden="true"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </motion.div>
      </MotionConfig>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(7,11,18,0.94)_0%,rgba(7,11,18,0.78)_26%,rgba(7,11,18,0.34)_48%,rgba(7,11,18,0.08)_66%,transparent_78%)]"
      />
      <div aria-hidden="true" className="hero-bottom-fade absolute inset-x-0 bottom-0 z-[1] h-48" />
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 z-[3] opacity-20 mix-blend-overlay" />

      <MotionConfig reducedMotion="never">
        <div className="relative z-10 flex h-full flex-col justify-end px-5 pt-28 pb-6 sm:px-12 sm:pb-8 lg:px-16">
          <div className="mb-8 flex flex-1 flex-col justify-end sm:mb-10 sm:justify-center">
            <motion.p
              className="intro-safe mb-5 flex items-center gap-3 text-[15px] font-medium text-[#f4f0e8]/80 sm:text-[16px]"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...rise, delay: 0.28 }}
            >
              <span className="h-px w-8 bg-coral" aria-hidden="true" />
              {site.hero.eyebrow}
            </motion.p>
            <h1
              id="content"
              tabIndex={-1}
              className="hero-title font-display leading-[0.95] font-bold tracking-[-0.045em]"
            >
              <AnimatePresence mode="wait">
                {active ? (
                  <motion.span
                    key={active.id}
                    className="intro-safe block"
                    initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <HeroSentence before={active.before} after={active.after} words={active.words} word={coral} />
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </h1>
            <motion.div
              className="intro-safe mt-7 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...rise, delay: 0.9 }}
            >
              <a
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-coral-strong px-5 text-[15px] font-medium text-white shadow-[0_12px_30px_-16px_var(--coral-strong)] hover:brightness-110"
              >
                View my work
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={site.cta.href}
                className="inline-flex h-12 items-center rounded-full border border-[#f4f0e8]/45 px-5 text-[15px] font-medium text-[#f4f0e8] hover:bg-white/10"
              >
                Let{"'"}s talk
              </a>
            </motion.div>
          </div>

          <motion.div
            className="intro-safe flex items-end justify-between gap-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...rise, delay: 1.1 }}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-[#f4f0e8]/80 uppercase">
              <p>6 projects shipped</p>
              <span className="hidden h-3 w-px bg-white/30 sm:block" aria-hidden="true" />
              <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {tools.map((tool, toolIndex) => (
                  <li key={tool} className="flex items-center gap-2.5">
                    {toolIndex > 0 ? <span aria-hidden="true" className="text-white/35">·</span> : null}
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden shrink-0 flex-col items-center gap-2 sm:flex">
              <span className="hero-scroll-line" aria-hidden="true" />
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#f4f0e8]/75 uppercase">Scroll</span>
            </div>
          </motion.div>
        </div>
      </MotionConfig>
      <noscript>
        <style>{`.intro-safe{opacity:1!important;transform:none!important;filter:none!important}`}</style>
      </noscript>
    </section>
  );
}
