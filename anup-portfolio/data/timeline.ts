export type MilestoneIcon = "graduation" | "briefcase" | "badge" | "award" | "rocket";

export interface Milestone {
  date: string;
  title: string;
  org?: string;
  description: string;
  icon: MilestoneIcon;
  current?: boolean;
}

export const timeline: Milestone[] = [
  {
    date: "2024",
    title: "B.Tech in Information Technology",
    org: "RCC Institute of Information Technology, Kolkata",
    description: "Graduated with a CGPA of 8.52/10.",
    icon: "graduation",
  },
  {
    date: "July 2024",
    title: "Technical Trainee at Anocloud",
    org: "Anocloud · Remote",
    description:
      "Joined as a Technical Trainee, building and testing production systems for client projects from the start.",
    icon: "briefcase",
  },
  {
    date: "2024",
    title: "Associate Cloud Engineer",
    org: "Google Cloud Certified",
    description:
      "Validated hands-on skills across GCP compute, networking, storage, and deployment fundamentals.",
    icon: "badge",
  },
  {
    date: "February 2025",
    title: "Software Engineer at Anocloud",
    org: "Anocloud · Remote",
    description:
      "Promoted to Software Engineer, owning full-stack products for clients in retail, healthcare, finance, HR and sales.",
    icon: "briefcase",
  },
  {
    date: "2025",
    title: "Professional Cloud Database Engineer",
    org: "Google Cloud Certified",
    description:
      "Professional-level certification in designing, managing, and optimizing cloud database systems.",
    icon: "award",
  },
  {
    date: "2026",
    title: "Professional Cloud Architect & Professional ML Engineer",
    org: "Google Cloud Certified",
    description:
      "Two more professional-level certifications — cloud architecture and productionizing machine learning on Google Cloud.",
    icon: "award",
  },
  {
    date: "Now",
    title: "Leading products from PRD to launch",
    description:
      "Taking products from requirements to launch with a small team and AI coding agents, using a repeatable, test-gated delivery process.",
    icon: "rocket",
    current: true,
  },
];

export const currentFocus = [
  "AI-native delivery with coding agents",
  "Spec-driven development: PRD → prototype → plan",
  "Human-in-the-loop AI features",
  "Security reviews: RBAC, 2FA, audit trails",
];
