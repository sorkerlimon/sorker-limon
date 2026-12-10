/**
 * All public copy for the portfolio.
 * Edit this file to change projects, the bio, experience, skills, and contact links.
 *
 * Project case studies live in src/data/projects.
 *
 * Hero sentences stay still. Only the coral word in each sentence rotates.
 */

export const site = {
  name: "MD Limon",
  shortName: "Limon",
  role: "DevOps / DevSecOps Engineer",
  location: "Dhaka, Bangladesh",
  url: "https://mdlimon.com",
  email: "hello@mdlimon.com",
  description:
    "MD Limon is a DevOps and DevSecOps engineer. I build AI agents and work on cloud and security infrastructure.",
  tagline: "Transform your Edge with AI.",

  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],

  cta: {
    label: "Let's talk",
    href: "/#contact",
  },

  hero: {
    eyebrow: "MD Limon — DevSecOps Engineer · AI Agents · Cloud Security",
    /** Each sentence stays put. `words` rotate in the coral slot, longest first in the width. */
    sentences: [
      {
        id: "every",
        before: "Every",
        after: "needs an AI Agent.",
        words: ["Business", "Startup", "Team", "Store", "Agency", "Workflow"],
      },
      {
        id: "secure",
        before: "Secure your",
        after: "with AI Agents.",
        words: ["Infrastructure", "Code", "Cloud", "Pipeline", "Kubernetes", "APIs"],
      },
      {
        id: "automate",
        before: "Automate your",
        after: "with AI Agents.",
        words: ["Operations", "Deployments", "Workflows", "Pipeline", "Support", "Reports"],
      },
    ],
  },

  work: {
    eyebrow: "Selected work",
    title: "Projects I have shipped.",
    lede: "Pipelines, cloud security, on-call agents, and the Bangla studio. Open a project for the problem, the approach, and what it taught me.",
  },

  about: {
    eyebrow: "About",
    title: "I build agents, and I tell stories.",
    lede: "I am based in Dhaka. I am a DevOps and DevSecOps engineer. I build AI agents, and I work on cloud and security infrastructure. I also make Bangla audiobooks and short-form story videos.",
    paragraphs: [
      "Most of my engineering work is the unglamorous part: the handoff, the eval, the thing that still runs on a Tuesday. I would rather ship one system I can explain than a pile of demos.",
      "On the other side of the desk I have a small studio. I write stories in Bangla, record them in my own voice, and cut them for YouTube Shorts and TikTok. Same person. Different craft.",
    ],
    skills: [
      "DevSecOps",
      "Kubernetes",
      "Cloud security",
      "AI agents",
      "Python",
      "TypeScript",
      "Voice & audio",
      "Bangla writing",
    ],
    stats: [
      { value: "Dhaka", label: "Based in Bangladesh" },
      { value: "Agents", label: "What I build" },
      { value: "Bangla", label: "Stories I record" },
    ],
    portrait: {
      src: "/images/about-limon.jpg",
      alt: "MD Limon",
    },
  },

  experience: {
    eyebrow: "Experience",
    title: "Where the work happens.",
    lede: "Independent practice in Dhaka. The same desk runs the pipelines and the studio.",
    items: [
      {
        year: "2024 — now",
        title: "Independent engineer",
        place: "Dhaka",
        note: "I design DevSecOps pipelines, cloud security agents, and the infrastructure those agents run on.",
      },
      {
        year: "2023 — now",
        title: "Bangla studio",
        place: "Voice & edit",
        note: "I write, record, and cut Bangla audiobooks and short-form story videos. The script, the voice, and the edit stay in one pair of hands.",
      },
      {
        year: "2021 — 2024",
        title: "Infrastructure & security",
        place: "Cloud systems",
        note: "Clusters, identity, and the controls that keep a release from shipping a secret or a wide-open network.",
      },
    ],
  },

  skills: {
    eyebrow: "Skills",
    title: "Tools I reach for.",
    lede: "The stack I use when a pipeline, an agent, or a recording has to keep working.",
    groups: [
      {
        label: "DevSecOps",
        items: ["GitHub Actions", "Terraform", "Kubernetes", "OPA", "Trivy", "Semgrep"],
      },
      {
        label: "Agents & cloud",
        items: ["Python", "TypeScript", "AWS", "IAM", "Evals", "Gateways"],
      },
      {
        label: "Studio",
        items: ["Voice recording", "Bangla script", "Edit", "YouTube Shorts", "TikTok"],
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's build something.",
    lede: "Send a note. I read them myself and reply from Dhaka.",
    emailLabel: "Email",
    socialLabel: "Elsewhere",
  },

  socials: [
    { label: "YouTube", href: "" },
    { label: "TikTok", href: "" },
  ],

  footer: {
    blurb: "DevOps and DevSecOps engineer. I build AI agents and cloud security infrastructure.",
    year: 2026,
  },
};
