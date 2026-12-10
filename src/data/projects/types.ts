export type ProjectLink = { label: string; href: string };

export type ProjectCoverId =
  | "pipeline"
  | "posture"
  | "cluster"
  | "incident"
  | "gateway"
  | "voice"
  | "payment"
  | "education"
  | "hr"
  | "marketplace"
  | "gaming";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  category: "Payment Infrastructure" | "Cloud & DevOps" | "AI-Powered SaaS" | "Backend Engineering" | "Gaming Platform" | "AI Agents" | "DevSecOps" | "Cloud" | "Creator";
  stack: string[];
  highlight?: string;
  metric?: string;
  metricLabel?: string;
  problem: string;
  approach: string[];
  architecture: string[];
  results: { value: string; label: string }[];
  learned: string;
  links: ProjectLink[];
  cover: ProjectCoverId;
  featured?: boolean;
  externalUrl?: string;
};
