import type { Project } from "./types";

export const postureAgent: Project = {
  slug: "cloud-security-posture-agent",
  title: "Cloud Security Posture Agent",
  summary:
    "A posture agent that reads cloud accounts, explains the drift in plain language, and opens the smallest change that restores the baseline.",
  year: "2025",
  role: "Engineer",
  category: "AI Agents",
  stack: ["AWS", "Python", "Steampipe", "IAM", "Agents"],
  metric: "48h",
  metricLabel: "to a clean baseline",
  problem:
    "The accounts had findings. Nobody owned the sentence that said which one mattered this week, so the list grew and the public paths stayed open.",
  approach: [
    "Read inventory through read-only roles. The agent never holds a write key.",
    "Cluster findings by blast radius: public exposure, identity, data, then everything else.",
    "Draft the change as a diff a person can apply, with the reason in the same pull request.",
    "Rescan after the merge and close the loop in the same thread.",
  ],
  architecture: ["Read-only roles", "Inventory", "Risk clusters", "Agent", "Change diff", "Rescan"],
  results: [
    { value: "48h", label: "From first scan to an agreed baseline" },
    { value: "3", label: "Accounts covered by one policy pack" },
    { value: "1st", label: "Public storage called out before the weekly review" },
  ],
  learned:
    "A posture tool that cannot explain why this finding matters gets ignored. The explanation is the product.",
  links: [
    { label: "GitHub", href: "#links" },
    { label: "Live demo", href: "#links" },
  ],
  cover: "posture",
};
