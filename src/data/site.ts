/**
 * Public copy for the portfolio.
 * Edit this file to change navigation, bio, experience, skills, and contact links.
 * Project case studies live in src/data/projects.
 */

export const site = {
  name: "MD Limon",
  shortName: "Limon",
  role: "DevOps Engineer",
  location: "Mirpur 10, Dhaka-1216, Bangladesh",
  url: "https://mdlimon.com",
  email: "sorkerlimon18@gmail.com",
  phone: "+8801635200923",
  description:
    "MD Limon is a DevOps Engineer with 4+ years of hands-on experience delivering cloud infrastructure, CI/CD automation, and system reliability for SaaS, FinTech, and EdTech products.",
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
  linkedinUrl: "https://www.linkedin.com/in/sorkerlimon",

  hero: {
    eyebrow: "DevOps Engineer · Agentic AI · Cloud Security",
    headline: {
      before: "I ",
      highlight: "secure and automate",
      after: " cloud infrastructure.",
    },
    primaryCta: { label: "Explore My Projects", href: "/#projects" },
    secondaryCta: { label: "Download CV", href: "/MD_Limon.pdf" },
    cvPath: "/MD_Limon.pdf",
    trust: [
      { value: "4+", label: "Years" },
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
      "I'm a BSc Engineering graduate in Computer Science & Engineering from World University of Bangladesh (2022, CGPA 3.46/4.00), with 4+ years of hands-on experience across IT infrastructure, DevOps, cloud technologies, and backend development.",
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
          "Managed and maintained CI/CD pipelines for 30+ projects across PHP, Python, Ruby, Node.js, and React using GitHub Actions, Jenkins, and Azure DevOps.",
          "Managed FinTech application deployments including payment gateways, transaction APIs, and digital wallet services with zero-downtime release processes and PCI-DSS-aligned controls.",
          "Oversaw EdTech platform infrastructure including LMS backends and student data APIs, coordinating releases around academic schedules.",
          "Developed, deployed, and maintained RAG applications with document ingestion, embeddings, vector storage, and LLM API integration on AWS.",
          "Built and managed LLM-integrated API services with agent workflows via LangChain and N8N; handled model serving and API cost controls on Kubernetes.",
          "Implemented LLM security controls using LlamaFirewall and NeMo Guardrails for prompt injection defense, output validation, and model safety policies.",
          "Managed multi-cloud infrastructure on AWS, Azure, DigitalOcean, and Cloudflare; containerized 30+ microservices with Docker and Kubernetes.",
          "Integrated SonarQube and OWASP ZAP into pipelines and maintained ISO 27001 compliance through regular vulnerability scans.",
          "Configured Grafana, Prometheus, and Uptime Kuma observability and built on-call runbooks protecting SLA commitments.",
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
          "Maintained AWS and DigitalOcean infrastructure (EC2, RDS, ECS, Lambda, DynamoDB) for high-availability production workloads.",
          "Implemented CI/CD pipelines via GitHub Actions and CloudFormation; configured firewalls, OpenVPN, NAT, DNS, and SFTP security stack.",
          "Developed Python automation scripts eliminating repetitive operational tasks for the infrastructure team.",
          "Designed and integrated RESTful APIs connecting Shopify, Odoo, and Baselinker platforms.",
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
          "Managed Active Directory, file servers, IIS, WSUS, Hyper-V, Linux, and database servers to ensure operations and data security.",
          "Managed firewall, switch, NAS, Nginx/Apache, NAT, DNS, and SFTP infrastructure to secure the network environment.",
          "Maintained and monitored AWS services including EC2, RDS, ECS, Lambda, and DynamoDB.",
          "Managed CI/CD pipelines using CloudFormation to define and manage infrastructure as code.",
          "Conducted vulnerability assessments using Wazuh SIEM and Nmap; managed Grafana, Prometheus, Wazuh, and Zabbix monitoring.",
          "Integrated security tools including Wazuh, SonarQube, OWASP ZAP, and Nessus; maintained ISO 27001 compliance.",
          "Led the AVCPR application (Django, MySQL, AWS) with research published in the ACM Digital Library.",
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
    lede: "Whether you're looking for cloud infrastructure expertise, DevOps engineering, AI-powered systems, or someone to solve complex technical challenges, I'd love to hear about it.",
    channels: [
      {
        label: "Email",
        href: "mailto:sorkerlimon18@gmail.com",
        value: "sorkerlimon18@gmail.com",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/sorkerlimon",
        value: "linkedin.com/in/sorkerlimon",
      },
      {
        label: "GitHub",
        href: "https://github.com/sorkerlimon",
        value: "github.com/sorkerlimon",
      },
      {
        label: "WhatsApp",
        href: "https://wa.me/8801635200923",
        value: "+880 1635-200923",
      },
    ],
  },

  socials: [
    { label: "Email", href: "mailto:sorkerlimon18@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sorkerlimon" },
    { label: "GitHub", href: "https://github.com/sorkerlimon" },
  ],

  footer: {
    blurb: "DevOps Engineer · Agentic AI",
    tagline: "Building secure systems for a smarter future.",
    year: 2026,
  },
};
