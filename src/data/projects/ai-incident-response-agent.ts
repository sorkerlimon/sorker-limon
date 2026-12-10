import type { Project } from "./types";

export const incidentAgent: Project = {
  slug: "ai-incident-response-agent",
  title: "AI Incident-Response Agent",
  summary:
    "An on-call agent that builds a timeline, pulls the runbook, and drafts the update so a person can decide instead of searching.",
  year: "2026",
  role: "Engineer",
  category: "AI Agents",
  stack: ["Python", "Pager", "Logs", "Agents", "Runbooks"],
  metric: "4m",
  metricLabel: "to a first timeline",
  problem:
    "The first twenty minutes of an incident were spent opening the same four dashboards and rewriting the same status line.",
  approach: [
    "Subscribe to the page, the deploy, and the error-budget burn.",
    "Build a timeline from deploys, config changes, and the first error signature.",
    "Match that signature to a runbook step and put the command in the thread.",
    "Draft the status update. A person is the one who sends it.",
  ],
  architecture: ["Page", "Signals", "Timeline", "Runbook", "Draft update", "Human send"],
  results: [
    { value: "4m", label: "To a first timeline after the page" },
    { value: "Draft", label: "Status a person can send" },
    { value: "In thread", label: "Runbook step, not a link farm" },
  ],
  learned:
    "The agent should not declare the incident over. It should make the next true sentence easy to check.",
  links: [
    { label: "GitHub", href: "#links" },
    { label: "Live demo", href: "#links" },
  ],
  cover: "incident",
};
