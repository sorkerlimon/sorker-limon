/**
 * Public copy for the portfolio.
 * Edit this file to change navigation, bio, experience, skills, and contact links.
 * Project case studies live in src/data/projects.
 */

export const site = {
  name: "MD Limon",
  shortName: "Limon",
  role: "DevSecOps Engineer",
  location: "Dhaka, Bangladesh",
  url: "https://mdlimon.com",
  email: "hello@mdlimon.com",
  description:
    "MD Limon is a DevOps engineer with 5+ years of experience delivering cloud infrastructure, CI/CD automation, and AI-powered systems for SaaS, FinTech, and EdTech products.",
  tagline: "Building secure systems for a smarter future.",

  nav: [
    { label: "Home", href: "/#top" },
    { label: "Projects", href: "/#projects" },
    { label: "Expertise", href: "/#expertise" },
    { label: "Experience", href: "/#experience" },
    { label: "Blog", href: "/#insights" },
  ],

  cta: {
    label: "Let's Talk",
    href: "/#contact",
  },

  availability: {
    label: "Available for work",
  },

  githubUrl: "https://github.com/sorkerlimon",

  /** TODO: replace with your real LinkedIn profile URL */
  linkedinUrl: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME",

  hero: {
    eyebrow: "DevSecOps Engineer · Agentic AI · Cloud Security",
    headline: {
      before: "I ",
      highlight: "secure and automate",
      after: " cloud infrastructure.",
    },
    primaryCta: { label: "Explore My Projects", href: "/#projects" },
    secondaryCta: { label: "Download CV", href: "/MD_Limon.pdf" },
    cvPath: "/MD_Limon.pdf",
    trust: [
      { value: "5+", label: "Years" },
      { value: "30+", label: "Projects" },
      { value: "FinTech & EdTech", label: "Industry focus" },
    ],
    portrait: {
      src: "/images/portrait.jpg",
      alt: "Professional portrait of MD Limon",
    },
  },

  /** Domain groups for the tech strip marquee (order matters). */
  techStrip: [
    {
      category: "AI & Agents",
      tools: ["Python", "FastAPI", "RAG", "LangChain", "LangGraph", "MCP", "n8n", "OpenAI", "Claude"],
      accent: true,
    },
    {
      category: "AI Security",
      tools: [
        "Guardrails",
        "Prompt Injection Testing",
        "NeMo Guardrails",
        "Llama Guard",
        "Promptfoo",
      ],
      accent: true,
    },
    { category: "Cloud & IaC", tools: ["AWS", "Terraform"] },
    {
      category: "DevSecOps",
      tools: ["SonarQube (SAST)", "OWASP ZAP (DAST)", "Trivy", "Gitleaks", "SafeLine WAF"],
    },
    { category: "Containers", tools: ["Docker", "Kubernetes"] },
    { category: "CI/CD", tools: ["GitHub Actions", "Argo CD"] },
    { category: "Observability", tools: ["Grafana", "Prometheus"] },
  ],

  work: {
    eyebrow: "Selected work",
    title: "Engineering That\nSolves Real Problems.",
    lede: "A collection of systems, infrastructure, and applications I've helped build, deploy, and scale.",
  },

  about: {
    eyebrow: "A little about me",
    title: "Engineering Beyond\nThe Ordinary.",
    paragraphs: [
      "I'm a BSc Engineering graduate in Computer Science & Engineering from World University of Bangladesh (2022, CGPA 3.46/4.00), with over five years of hands-on experience across IT infrastructure, DevOps, cloud technologies, and backend development.",
      "I deliver cloud infrastructure, CI/CD automation, and system reliability for SaaS, FinTech, and EdTech products—while building and operating AI-powered services including RAG pipelines and LLM-integrated APIs.",
      "I enjoy solving complex infrastructure challenges, automating repetitive processes, and turning ideas into production-ready applications.",
    ],
    focus: [
      {
        index: "01",
        title: "Infrastructure",
        description:
          "Designing and managing reliable cloud infrastructure and deployment environments.",
      },
      {
        index: "02",
        title: "Automation",
        description:
          "Building automated workflows, CI/CD pipelines, and scalable engineering systems.",
      },
      {
        index: "03",
        title: "Intelligence",
        description: "Exploring AI agents, LLM integrations, and intelligent automation.",
      },
    ],
    portrait: {
      src: "/images/about-limon.jpg",
      alt: "MD Limon",
    },
  },

  expertise: {
    eyebrow: "What I work with",
    title: "My Engineering\nToolkit.",
    cards: [
      {
        title: "Cloud & Infrastructure",
        description: "Building reliable, scalable, and secure cloud environments.",
        skills: [
          "AWS",
          "Microsoft Azure",
          "DigitalOcean",
          "Terraform",
          "CloudFormation",
          "Linux Administration",
          "NGINX",
        ],
      },
      {
        title: "DevOps & Automation",
        description: "Automating infrastructure, deployment pipelines, and application delivery.",
        skills: [
          "Docker",
          "Kubernetes",
          "GitHub Actions",
          "Argo CD",
          "GitOps",
          "CI/CD",
          "Python",
          "Bash",
        ],
      },
      {
        title: "AI Engineering",
        description:
          "Developing AI-powered applications, intelligent agents, and LLM-based workflows.",
        skills: [
          "Python",
          "LangChain",
          "LangGraph",
          "RAG",
          "OpenAI API",
          "Anthropic API",
          "Google Gemini",
          "Pinecone",
          "ChromaDB",
          "Weaviate",
        ],
      },
      {
        title: "Security & Observability",
        description:
          "Improving infrastructure security, system visibility, and operational reliability.",
        skills: [
          "Wazuh",
          "Grafana",
          "Prometheus",
          "Grafana Alloy",
          "ELK Stack",
          "Security Automation",
          "Vulnerability Management",
          "Infrastructure Hardening",
        ],
      },
    ],
  },

  agents: {
    eyebrow: "Beyond traditional engineering",
    title: "Building AI Agents.\nSecuring Their Actions.",
    description:
      "Exploring the intersection of AI engineering and security through intelligent agents, controlled tool execution, governance, and secure automation.",
    areas: [
      "AI Agent Architecture",
      "Agent Security & Governance",
      "Tool Permission Management",
      "Prompt Injection Protection",
      "Human-in-the-Loop Systems",
      "AI Observability",
    ],
    flow: [
      "User",
      "AI Agent",
      "Reasoning Engine",
      "Security & Policy Layer",
      "Controlled Tool Execution",
      "Observability",
    ],
    projectSlug: "secure-llm-gateway",
  },

  experience: {
    eyebrow: "Career journey",
    title: "Where I've\nMade an Impact.",
    items: [
      {
        company: "Technobd Web Solutions (Pvt.) Ltd.",
        role: "DevOps Engineer",
        period: "Oct 2024 — Present · Dhaka, Bangladesh",
        responsibilities: [
          "Manage CI/CD pipelines for 50+ projects across PHP, Python, Ruby, Node.js, and React.",
          "Run FinTech deployments for payment gateways, transaction APIs, and wallet services with zero-downtime releases.",
          "Support EdTech platform infrastructure including LMS backends and student data APIs.",
          "Develop and operate RAG applications and LLM-integrated APIs on AWS with LangChain and N8N.",
          "Apply LLM security controls with LlamaFirewall and NeMo Guardrails for prompt injection defense.",
          "Manage multi-cloud infrastructure on AWS, Azure, DigitalOcean, and Cloudflare with Docker and Kubernetes.",
          "Maintain observability with Grafana, Prometheus, and Uptime Kuma, plus ISO 27001-aligned security scanning.",
        ],
        technologies: [
          "AWS",
          "Azure",
          "Docker",
          "Kubernetes",
          "GitHub Actions",
          "Jenkins",
          "LangChain",
          "RAG",
          "Grafana",
        ],
      },
      {
        company: "Moblax.cz",
        role: "DevOps Engineer",
        period: "Jan 2023 — Mar 2024 · Czech Republic (Remote)",
        responsibilities: [
          "Maintained AWS and DigitalOcean infrastructure for high-availability production workloads.",
          "Implemented CI/CD with GitHub Actions and CloudFormation.",
          "Configured firewalls, OpenVPN, NAT, DNS, and SFTP security controls.",
          "Built Python automation to remove repetitive operational work.",
          "Designed and integrated REST APIs connecting Shopify, Odoo, and Baselinker.",
        ],
        technologies: [
          "AWS",
          "DigitalOcean",
          "GitHub Actions",
          "CloudFormation",
          "Python",
          "OpenVPN",
        ],
      },
      {
        company: "Intelligent Image Management Limited (IIML)",
        role: "System Engineer",
        period: "Oct 2021 — Oct 2024 · Mirpur DOHS, Dhaka",
        responsibilities: [
          "Managed Active Directory, file servers, IIS, WSUS, Hyper-V, Linux, and database servers.",
          "Operated firewall, switch, NAS, Nginx/Apache, NAT, DNS, and SFTP infrastructure.",
          "Monitored AWS services including EC2, RDS, ECS, Lambda, and DynamoDB.",
          "Built CI/CD and infrastructure-as-code workflows with CloudFormation.",
          "Ran vulnerability assessments with Wazuh SIEM and maintained Grafana, Prometheus, and Zabbix monitoring.",
          "Led the AVCPR Django/MySQL/AWS application with research published in the ACM Digital Library.",
        ],
        technologies: [
          "AWS",
          "CloudFormation",
          "Wazuh",
          "Grafana",
          "Prometheus",
          "Django",
          "Python",
          "Linux",
        ],
      },
    ],
  },

  insights: {
    eyebrow: "Thoughts & technical notes",
    title: "Ideas, Insights &\nEngineering Notes.",
    lede: "Notes on AI agents, infrastructure, security, and the systems that keep production calm.",
  },

  contact: {
    eyebrow: "Let's connect",
    title: "Have an Idea?\nLet's Build Something.",
    lede: "Whether you're looking for cloud infrastructure expertise, DevSecOps engineering, AI-powered systems, or someone to solve complex technical challenges, I'd love to hear about it.",
    channels: [
      { label: "Email", href: "mailto:hello@mdlimon.com", value: "hello@mdlimon.com" },
      { label: "LinkedIn", href: "", value: "LinkedIn" },
      { label: "GitHub", href: "", value: "GitHub" },
      { label: "WhatsApp", href: "", value: "WhatsApp" },
    ],
  },

  socials: [
    { label: "Email", href: "mailto:hello@mdlimon.com" },
    { label: "LinkedIn", href: "" },
    { label: "GitHub", href: "" },
  ],

  footer: {
    blurb: "DevSecOps Engineer · Agentic AI",
    tagline: "Building secure systems for a smarter future.",
    year: 2026,
  },
};
