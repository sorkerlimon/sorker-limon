import type { Project } from "./types";

export const classtune: Project = {
  slug: "classtune",
  title: "Classtune",
  summary:
    "An education technology platform supported by Azure cloud infrastructure and automated deployment workflows.",
  year: "Featured",
  role: "Cloud & DevOps engineer",
  category: "Cloud & DevOps",
  stack: ["Microsoft Azure", "Docker", "CI/CD", "Microservices"],
  highlight: "Azure infrastructure and automated deployment workflows for an education platform.",
  problem:
    "Education platforms need dependable releases and cloud environments that can grow with product demand.",
  approach: [
    "Support the platform on Microsoft Azure with infrastructure suited to microservices.",
    "Containerize services with Docker for consistent promotion across environments.",
    "Automate deployment workflows so releases are repeatable instead of manual.",
    "Keep operational ownership close to the services teams rely on every day.",
  ],
  architecture: ["Product clients", "API services", "Azure resources", "CI/CD pipelines", "Containers"],
  results: [
    { value: "Azure", label: "Cloud home for the platform" },
    { value: "CI/CD", label: "Automated deployment workflows" },
    { value: "Docker", label: "Portable service packaging" },
  ],
  learned:
    "EdTech infrastructure succeeds when deploys are calm and the cloud layout matches how the product actually ships.",
  links: [],
  cover: "education",
  featured: true,
};
