import type { Project } from "./types";

export const mewzones: Project = {
  slug: "mewzones",
  title: "MewZones",
  summary:
    "A marketplace platform with seller management, authentication, and media handling capabilities.",
  year: "Featured",
  role: "Backend engineer",
  category: "Backend Engineering",
  stack: ["Django", "Python", "PostgreSQL", "NGINX", "Docker"],
  highlight: "Seller management, authentication, and media handling on a Django stack.",
  problem:
    "Marketplaces need trustworthy auth, seller workflows, and media handling that stay stable under real traffic.",
  approach: [
    "Build core marketplace backend capabilities with Django and Python.",
    "Persist transactional data in PostgreSQL.",
    "Front services with NGINX and package deployments with Docker.",
    "Keep authentication, seller management, and media flows explicit and operable.",
  ],
  architecture: ["Web clients", "Django API", "PostgreSQL", "Media storage", "NGINX", "Docker"],
  results: [
    { value: "Django", label: "Backend application framework" },
    { value: "PostgreSQL", label: "Primary data store" },
    { value: "NGINX + Docker", label: "Delivery and packaging layer" },
  ],
  learned:
    "Marketplace backends earn trust through clear auth boundaries and media pipelines that operators can reason about.",
  links: [],
  cover: "marketplace",
  featured: true,
};
