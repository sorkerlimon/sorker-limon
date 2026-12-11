import type { Project } from "./types";

export const authpay: Project = {
  slug: "authpay",
  title: "AuthPay",
  summary:
    "Cloud & infrastructure engineer for a payment platform on AWS with serverless microservices.",
  year: "Featured",
  role: "Cloud & infrastructure engineer",
  category: "Payment Infrastructure",
  stack: ["AWS ECS", "AWS Lambda", "Docker", "Microservices"],
  highlight: "Cloud infrastructure, deployment architecture, and payment service reliability.",
  problem:
    "Payment services need reliable infrastructure, predictable deploys, and clear service boundaries so failures stay isolated.",
  approach: [
    "Shape AWS infrastructure around service boundaries instead of a single shared runtime.",
    "Use containerized services on ECS for steady workloads and Lambda where event-driven steps fit better.",
    "Keep deployment and packaging consistent with Docker so environments stay reproducible.",
    "Focus reliability work on the paths that move money and identity.",
  ],
  architecture: ["Client apps", "API layer", "ECS services", "Lambda workers", "AWS platform services"],
  results: [
    { value: "AWS", label: "Cloud foundation for payment workloads" },
    { value: "ECS + Lambda", label: "Mixed compute for steady and event-driven paths" },
    { value: "Docker", label: "Consistent packaging across environments" },
  ],
  learned:
    "Payment platforms reward boring reliability. Clear service boundaries matter more than clever orchestration.",
  links: [],
  cover: "payment",
  featured: true,
};
