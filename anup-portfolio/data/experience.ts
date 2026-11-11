export interface ExperienceMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
}

export interface ExperienceRole {
  title: string;
  period: string;
}

/** A product or client engagement delivered within this job. */
export interface ExperienceProject {
  name: string;
  tagline: string;
  stack: string[];
  bullets: string[];
}

export interface Experience {
  company: string;
  companyUrl?: string;
  /** Most recent role first. */
  roles: ExperienceRole[];
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  metrics: ExperienceMetric[];
  projects: ExperienceProject[];
}

export const experience: Experience[] = [
  {
    company: "Anocloud",
    companyUrl: "https://anocloud.in/",
    roles: [
      { title: "Software Engineer", period: "Feb 2025 – Present" },
      { title: "Technical Trainee", period: "Jul 2024 – Jan 2025" },
    ],
    location: "Jamshedpur, India (Remote)",
    period: "Jul 2024 – Present",
    current: true,
    summary:
      "I build full-stack products for AnoCloud and its clients across retail, healthcare, finance, HR and sales, from requirements to launch. I use a reusable AI delivery framework that splits work into small, testable tasks.",
    metrics: [
      { value: 500, label: "employees paid in under 30s" },
      { value: 3.6, suffix: "M+", label: "POS receipts synced", decimals: 1 },
      { value: 1400, suffix: "+", label: "automated tests at launch" },
      { value: 150, suffix: "", label: "issues found & fixed pre-launch" },
      { value: 10, suffix: "+", label: "companies on invoice platform" },
    ],
    projects: [
      {
        name: "Karmik",
        tagline: "HRMS for Indian companies",
        stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "GCP"],
        bullets: [
          "Designed a 53-screen interactive prototype for 4 roles (Founder, HR, Manager, Employee) from the PRD, then architected the system: NestJS API, Next.js app and shared data validation.",
          "Built two-step payroll (HR prepares, Founder approves) that sends payslips automatically and shows salaries only by role level. It processes 500 employees in under 30 seconds, turning a 3–5 day manual Excel task into a same-day review.",
          "Replaced paper onboarding with self-service joining links, so new joiners finish in about 30 minutes online instead of days of forms. Exits are checklist-driven, with final pay held until clearance and relieving letters generated automatically.",
          "Led 3 engineers and AI coding agents, with security reviews covering role-based access, 2FA and masked ID/bank data. Launched with 610 backend and 188 browser tests passing and 88 issues fixed.",
        ],
      },
      {
        name: "Saarthi",
        tagline: "AI-assisted sales outreach platform",
        stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Groq"],
        bullets: [
          "Designed the architecture and an 18-screen prototype for 3 roles (Rep, Lead, Admin) built around a 6-step daily routine.",
          "Built a warm-up gate (visit, like, comment) that unlocks a connection request only after real engagement, plus follow-up reminders at 3, 7 and 15 days.",
          "Built AI message drafting in 3 angles with brand-voice checks and human-in-the-loop approval of every message.",
          "Secured with 2FA, RBAC, rate limits and an audit trail (DPDP Act). Shipped with 700+ tests (~75% coverage) and 62 issues fixed.",
        ],
      },
      {
        name: "Retail Home Delivery Platform",
        tagline: "Retail chain client",
        stack: ["NestJS", "Next.js", "Flutter", "PostgreSQL", "AWS"],
        bullets: [
          "Built the POS sync service (checkpoint/resume, selective repair) that syncs store sales every 20 minutes and holds 3.6M+ receipts.",
          "Set up the NestJS backend, AWS S3 storage and admin web, and linked POS receipts so customers can book home delivery.",
          "Added daily SAP stock snapshots and KPI queries (sales, stock-outs, supplier fill rates) for business dashboards.",
          "Helped plan the phases and tested the customer, staff and driver apps end to end, finding and fixing bugs.",
        ],
      },
      {
        name: "Other client projects",
        tagline: "Healthcare & finance",
        stack: ["NestJS", "Next.js", "Prisma", "WebSockets", "Docker", "GCP"],
        bullets: [
          "Hospital Visitor Tracking System: built QR gate passes with visitor photos for multi-branch hospital chains.",
          "Multi-tenant Invoice Platform: GST invoicing with separate data per company, used by 10+ companies.",
        ],
      },
    ],
  },
];
