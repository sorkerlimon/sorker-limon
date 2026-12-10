import type { Project } from "./types";

export const llmGateway: Project = {
  slug: "secure-llm-gateway",
  title: "Secure LLM Gateway",
  summary:
    "One front door for model calls. It checks the caller, redacts secrets, and keeps enough of a log to replay a bad answer.",
  year: "2026",
  role: "Engineer",
  category: "DevSecOps",
  stack: ["TypeScript", "Gateway", "DLP", "OIDC", "Evals"],
  metric: "100%",
  metricLabel: "prompts through the gate",
  problem:
    "People pasted tickets, keys, and customer text into whatever model tab was open. There was no log, and no way to say no.",
  approach: [
    "Apps call one gateway. Direct provider keys leave the laptops.",
    "Redact secrets, tokens, and obvious personal data before the request leaves.",
    "Bind every call to a person or a workload, and refuse calls that skip the policy.",
    "Keep a replay log of the prompt class, the tool calls, and the answer so an eval can run later.",
  ],
  architecture: ["Caller", "Auth", "Redaction", "Policy", "Model", "Replay log"],
  results: [
    { value: "0", label: "Direct provider keys left in the apps I migrated" },
    { value: "Local", label: "Secrets stripped before the model sees them" },
    { value: "Replay", label: "Every call can be scored in an eval" },
  ],
  learned:
    "Redaction has to be boring and local. If it is slow, people route around it.",
  links: [
    { label: "GitHub", href: "#links" },
    { label: "Live demo", href: "#links" },
  ],
  cover: "gateway",
};
