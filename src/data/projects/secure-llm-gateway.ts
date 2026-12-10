import type { Project } from "./types";

export const llmGateway: Project = {
  slug: "secure-llm-gateway",
  title: "Secure LLM Gateway",
  summary:
    "One front door for model calls. It checks the caller, redacts secrets, and keeps enough of a log to replay a bad answer.",
  year: "2026",
  role: "Engineer",
  category: "AI Agents",
  stack: ["TypeScript", "Gateway", "DLP", "OIDC", "Evals"],
  highlight: "Caller auth, secret redaction, policy checks, and replayable logs for model traffic.",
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
    { value: "Gateway", label: "Single controlled front door for model calls" },
    { value: "Local DLP", label: "Secrets stripped before the model sees them" },
    { value: "Replay", label: "Calls can be reviewed and scored later" },
  ],
  learned:
    "Redaction has to be boring and local. If it is slow, people route around it.",
  links: [],
  cover: "gateway",
  featured: true,
};
