import type { Project } from "./types";

export const pipelineAgent: Project = {
  slug: "devsecops-pipeline-agent",
  title: "Autonomous DevSecOps Pipeline Agent",
  summary:
    "An agent that watches each pull request, runs the security gates, and only pages a person when a finding is real.",
  year: "2025",
  role: "Engineer",
  category: "DevSecOps",
  stack: ["GitHub Actions", "Python", "Trivy", "OPA", "Semgrep"],
  metric: "11m",
  metricLabel: "median gate time",
  problem:
    "Reviews piled up at the end of the week. Scanners shouted at everything. Most of it was noise, and the findings that mattered showed up after the merge.",
  approach: [
    "Collect secrets, image, infrastructure, and dependency checks into one event the agent can read.",
    "Score each finding against the repository policy, not a generic severity table.",
    "Open a fix pull request for the boring cases: pinned digests, missing headers, and tokens with a known rotation path.",
    "Page a person only when confidence is low, or the change touches identity, production data, or a public ingress.",
  ],
  architecture: ["Webhook", "Scanners", "Policy", "Agent", "Fix pull request", "Human gate"],
  results: [
    { value: "11m", label: "Median time from push to a decision" },
    { value: "70%", label: "Findings closed without a person" },
    { value: "0", label: "Secrets merged in the quarter I measured" },
  ],
  learned:
    "The agent stays calm only when the policy is. I spent more time writing exceptions people would follow than writing the prompt.",
  links: [
    { label: "GitHub", href: "#links" },
    { label: "Live demo", href: "#links" },
  ],
  cover: "pipeline",
  featured: true,
};
