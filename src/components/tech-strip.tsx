import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import { LuBrain } from "react-icons/lu";
import {
  SiArgo,
  SiDocker,
  SiFastapi,
  SiGithubactions,
  SiGrafana,
  SiKubernetes,
  SiPrometheus,
  SiPython,
  SiTerraform,
} from "react-icons/si";
import { Container } from "@/components/container";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

const iconMap: Record<string, IconType> = {
  AWS: FaAws,
  Terraform: SiTerraform,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  "GitHub Actions": SiGithubactions,
  "Argo CD": SiArgo,
  Grafana: SiGrafana,
  Prometheus: SiPrometheus,
  Python: SiPython,
  FastAPI: SiFastapi,
  RAG: LuBrain,
};

function ToolChip({ name }: { name: string }) {
  const Icon = iconMap[name] ?? LuBrain;
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[13px] tracking-[0.08em] text-[#d4d8e0] uppercase transition-colors hover:text-foreground">
      <Icon className="size-3.5 shrink-0 text-current opacity-85" aria-hidden />
      <span className="whitespace-nowrap">{name}</span>
    </span>
  );
}

export function TechStrip() {
  const count = site.techStrip.length;

  return (
    <section
      aria-label="Technology stack"
      className="tech-strip relative z-10 shrink-0 border-t border-line/70 bg-background-secondary/55"
    >
      <Container className="py-4">
        <div className="tech-strip-row">
          {site.techStrip.map((group, index) => (
            <div
              key={group.category}
              className={cn(
                "tech-strip-col px-3 sm:px-4",
                "border-line/55",
                index % 2 === 0 && "max-md:border-r",
                index !== count - 1 && "md:border-r",
              )}
            >
              <p className="font-mono text-[12px] leading-none tracking-[0.14em] text-accent uppercase">
                {group.category}
              </p>
              <div className="tech-strip-tools">
                {group.tools.map((tool) => (
                  <ToolChip key={tool} name={tool} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
