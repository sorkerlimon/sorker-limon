"use client";

import type { IconType } from "react-icons";
import { useEffect, useRef } from "react";
import { FaAws } from "react-icons/fa";
import { LuBrain, LuPlug, LuShield } from "react-icons/lu";
import { RiSafeLine } from "react-icons/ri";
import {
  SiArgo,
  SiClaude,
  SiDocker,
  SiFastapi,
  SiGithubactions,
  SiGrafana,
  SiKubernetes,
  SiLangchain,
  SiLanggraph,
  SiN8N,
  SiOwasp,
  SiPrometheus,
  SiPython,
  SiSonarqubecloud,
  SiTerraform,
  SiTrivy,
} from "react-icons/si";
import { TbBrandOpenai } from "react-icons/tb";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

/** Match prior 45s loop speed (~68px/s) as the track grows. */
const MARQUEE_PX_PER_SEC = 68;

const iconMap: Record<string, IconType> = {
  Python: SiPython,
  FastAPI: SiFastapi,
  RAG: LuBrain,
  LangChain: SiLangchain,
  LangGraph: SiLanggraph,
  MCP: LuPlug,
  n8n: SiN8N,
  OpenAI: TbBrandOpenai,
  Claude: SiClaude,
  AWS: FaAws,
  Terraform: SiTerraform,
  "SonarQube (SAST)": SiSonarqubecloud,
  "OWASP ZAP (DAST)": SiOwasp,
  Trivy: SiTrivy,
  "SafeLine WAF": RiSafeLine,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  "GitHub Actions": SiGithubactions,
  "Argo CD": SiArgo,
  Grafana: SiGrafana,
  Prometheus: SiPrometheus,
  // AI Security + anything without an official logo → generic shield
  Guardrails: LuShield,
  "Prompt Injection Testing": LuShield,
  "NeMo Guardrails": LuShield,
  "Llama Guard": LuShield,
  Promptfoo: LuShield,
  Gitleaks: LuShield,
};

function ToolChip({ name }: { name: string }) {
  const Icon = iconMap[name] ?? LuShield;
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[13px] tracking-[0.08em] text-[#d4d8e0] uppercase sm:gap-2 sm:text-[14px]">
      <Icon className="size-3.5 shrink-0 text-current opacity-85 sm:size-4" aria-hidden />
      <span className="whitespace-nowrap">{name}</span>
    </span>
  );
}

function DomainGroup({
  category,
  tools,
  accent,
}: {
  category: string;
  tools: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={cn(
        "tech-marquee-group inline-flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 sm:gap-3.5 sm:px-3.5",
        accent && "bg-accent/[0.1] ring-1 ring-accent/25",
      )}
    >
      <p className="shrink-0 font-mono text-[12px] leading-none tracking-[0.14em] text-accent uppercase sm:text-[13px]">
        {category}
      </p>
      <div className="flex items-center gap-3 sm:gap-3.5">
        {tools.map((tool) => (
          <ToolChip key={tool} name={tool} />
        ))}
      </div>
    </div>
  );
}

function MarqueeSet({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div
      className="tech-marquee-set flex shrink-0 items-center"
      aria-hidden={ariaHidden || undefined}
    >
      {site.techStrip.map((group) => (
        <div key={`${group.category}-${ariaHidden ? "b" : "a"}`} className="flex items-center">
          <DomainGroup category={group.category} tools={group.tools} accent={group.accent} />
          {/* Trailing sep keeps spacing seamless between duplicated sets */}
          <span className="tech-marquee-sep mx-3 h-7 w-px shrink-0 bg-white/15 sm:mx-4" aria-hidden />
        </div>
      ))}
    </div>
  );
}

export function TechStrip() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const applyDuration = () => {
      const set = track.querySelector<HTMLElement>(".tech-marquee-set");
      if (!set) return;
      const width = set.getBoundingClientRect().width;
      if (width <= 0) return;
      const seconds = Math.max(30, Math.round(width / MARQUEE_PX_PER_SEC));
      track.style.setProperty("--tech-marquee-duration", `${seconds}s`);
    };

    applyDuration();
    const ro = new ResizeObserver(applyDuration);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      aria-label="Technology stack"
      className="tech-strip relative z-10 shrink-0 border-t border-line/70 bg-background-secondary/55"
    >
      <div className="tech-marquee py-4 sm:py-5">
        <div ref={trackRef} className="tech-marquee-track">
          <MarqueeSet />
          <MarqueeSet ariaHidden />
        </div>
      </div>
    </section>
  );
}
