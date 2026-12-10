export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  category: "DevSecOps" | "AI Agents" | "Cloud" | "Creator";
  stack: string[];
  metric: string;
  metricLabel: string;
  problem: string;
  approach: string[];
  architecture: string[];
  results: { value: string; label: string }[];
  learned: string;
  links: ProjectLink[];
  cover: "pipeline" | "posture" | "cluster" | "incident" | "gateway" | "voice";
  featured?: boolean;
};
