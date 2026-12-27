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
    date: "August 2024",
    title: "Technical Trainee at AnoCloud",
    org: "AnoCloud · Remote",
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
    title: "Software Engineer at AnoCloud",
    org: "AnoCloud · Remote",
    description:
      "Promoted to Software Engineer, owning full-stack products for clients in retail, healthcare, finance, HR and sales.",
    icon: "briefcase",
  },
  {
    date: "2025",
    title: "Professional Cloud Architect & Professional Cloud Database Engineer",
    org: "Google Cloud Certified",
    description:
      "Two professional-level certifications: designing secure, scalable cloud systems, and running cloud databases.",
    icon: "award",
  },
  {
    date: "2026",
    title: "Professional Machine Learning Engineer",
    org: "Google Cloud Certified",
    description:
      "A third professional-level certification: building and running machine learning on Google Cloud.",
    icon: "award",
  },
  {
    date: "Now",
    title: "Leading a data-privacy product",
    description:
      "After taking Karmik and Saarthi to launch, now leading a DPDP compliance platform with a small team and AI coding agents, using a repeatable, test-gated delivery process.",
    icon: "rocket",
    current: true,
  },
];

export const currentFocus = [
  "AI agents with role checks and confirmation",
  "Spec-driven development: PRD → prototype → plan",
  "Testing AI features with question sets",
  "Security reviews: RBAC, 2FA, audit trails",
];
