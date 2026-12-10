import { incidentAgent } from "./ai-incident-response-agent";
import { banglaStories } from "./bangla-stories-audiobooks";
import { postureAgent } from "./cloud-security-posture-agent";
import { pipelineAgent } from "./devsecops-pipeline-agent";
import { llmGateway } from "./secure-llm-gateway";
import type { Project } from "./types";
import { zeroTrustCluster } from "./zero-trust-kubernetes";

export type { Project, ProjectLink } from "./types";

export const categories = ["All", "DevSecOps", "AI Agents", "Cloud", "Creator"] as const;
export type Category = (typeof categories)[number];

export const projects: Project[] = [
  pipelineAgent,
  postureAgent,
  zeroTrustCluster,
  incidentAgent,
  llmGateway,
  banglaStories,
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectNeighbors(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
