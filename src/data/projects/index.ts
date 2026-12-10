import { authpay } from "./authpay";
import { classtune } from "./classtune";
import { dreamhrAi } from "./dreamhr-ai";
import { gameOfUnity } from "./game-of-unity";
import { mewzones } from "./mewzones";
import { llmGateway } from "./secure-llm-gateway";
import type { Project } from "./types";

export type { Project, ProjectLink, ProjectCoverId } from "./types";

export const categories = [
  "All",
  "Payment Infrastructure",
  "Cloud & DevOps",
  "AI-Powered SaaS",
  "Backend Engineering",
  "Gaming Platform",
  "AI Agents",
] as const;
export type Category = (typeof categories)[number];

export const projects: Project[] = [
  authpay,
  classtune,
  dreamhrAi,
  mewzones,
  gameOfUnity,
  llmGateway,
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
