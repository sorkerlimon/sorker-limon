import type { Project } from "./types";

export const dreamhrAi: Project = {
  slug: "dreamhr-ai",
  title: "DreamHR AI",
  summary:
    "AI & cloud engineer for a workforce productivity platform with AI integrations and cloud infrastructure.",
  year: "Featured",
  role: "AI & cloud engineer",
  category: "AI-Powered SaaS",
  stack: ["Python", "AI Integration", "APIs", "Cloud Infrastructure"],
  highlight: "AI integration and cloud infrastructure for workforce productivity workflows.",
  problem:
    "Workforce platforms need AI features that sit on solid APIs and cloud foundations, not disconnected demos.",
  approach: [
    "Integrate AI capabilities into product workflows with Python services and APIs.",
    "Keep cloud infrastructure ready for the data and inference paths the product depends on.",
    "Treat monitoring and productivity features as production systems with clear ownership.",
    "Prefer integrations that can be operated, observed, and iterated safely.",
  ],
  architecture: ["Product UI", "API layer", "AI integrations", "Python services", "Cloud infrastructure"],
  results: [
    { value: "Python", label: "Service and integration language" },
    { value: "AI APIs", label: "Model-backed product capabilities" },
    { value: "Cloud", label: "Runtime foundation for the platform" },
  ],
  learned:
    "AI product work only sticks when the surrounding APIs and cloud operations are treated as first-class engineering.",
  links: [],
  cover: "hr",
  featured: true,
};
