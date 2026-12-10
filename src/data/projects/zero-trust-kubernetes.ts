import type { Project } from "./types";

export const zeroTrustCluster: Project = {
  slug: "zero-trust-kubernetes",
  title: "Zero-Trust Kubernetes Infrastructure",
  summary:
    "A cluster where workloads prove who they are, the network denies by default, and nobody holds a standing admin token.",
  year: "2025",
  role: "Engineer",
  category: "Cloud",
  stack: ["Kubernetes", "Istio", "SPIFFE", "Terraform", "Kyverno"],
  metric: "0",
  metricLabel: "standing cluster-admin",
  problem:
    "The cluster was convenient. Every service could talk to every other service, and the break-glass kubeconfig lived in a pinned chat message.",
  approach: [
    "Issue a workload identity at start, and refuse traffic that cannot present it.",
    "Default-deny the network, then allow only the pairs that actually call each other.",
    "Block privileged pods, host paths, and images that are not signed at admission.",
    "Make admin access a short-lived request that is recorded and gone when the window closes.",
  ],
  architecture: ["Identity", "Mesh", "Network policy", "Admission", "Audit", "Break-glass"],
  results: [
    { value: "Deny", label: "Default between namespaces" },
    { value: "30m", label: "Admin sessions expire" },
    { value: "Signed", label: "Images must verify before they schedule" },
  ],
  learned:
    "Zero trust fails in the exception list. I kept the break-glass path short and loud instead of pretending it would never be used.",
  links: [
    { label: "GitHub", href: "#links" },
    { label: "Live demo", href: "#links" },
  ],
  cover: "cluster",
};
