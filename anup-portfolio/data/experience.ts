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
    company: "AnoCloud",
    companyUrl: "https://anocloud.in/",
    roles: [
      { title: "Software Engineer", period: "Feb 2025 – Present" },
      { title: "Technical Trainee", period: "Aug 2024 – Jan 2025" },
    ],
    location: "Jamshedpur, India (Remote)",
    period: "Aug 2024 – Present",
    current: true,
    summary:
      "I build full-stack and AI products for AnoCloud and its clients across retail, healthcare, finance, HR, sales and compliance. I lead 3 junior engineers, guiding them on their projects, and work with AI coding agents using a reusable delivery framework that splits work into small, testable tasks.",
    metrics: [
      { value: 500, label: "employees' payroll prepared in under 30s" },
      { value: 3.6, suffix: "M+", label: "POS receipts synced", decimals: 1 },
      { value: 4300, suffix: "+", label: "automated tests across 3 products" },
      { value: 250, suffix: "+", label: "issues fixed" },
      { value: 10, suffix: "+", label: "companies on invoice platform" },
    ],
    projects: [
      {
        name: "Karmik",
        tagline: "HRMS for Indian companies",
        stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "GCP"],
        bullets: [
          "Took over an existing project and restructured its codebase, and designed a 75-screen interactive prototype for 4 roles (Founder, HR, Manager, Employee). Deployed on Google Cloud with hourly backups and alerts.",
          "Delivered two-step payroll (HR prepares, Founder approves) with PF, ESI, TDS and professional tax. It prepares 500 employees in under 30 seconds, built to turn a 3–5 day Excel task into a same-day review.",
          "Delivered secure self-service joining links that replace paper onboarding: about 30 minutes online instead of days of forms. Exits are checklist-driven, with final pay held until clearance and relieving letters generated automatically.",
          "Guided 3 junior engineers and worked with AI coding agents, with security reviews covering role-based access, 2FA and masked ID/bank data. Automated tests went from 36 to 890+, with 170+ issues found and fixed.",
        ],
      },
      {
        name: "Saarthi",
        tagline: "AI-assisted sales outreach platform",
        stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Claude API", "GCP"],
        bullets: [
          "Re-architected the first version into a NestJS API and a Next.js app, and designed a 57-screen prototype for 3 roles (Rep, Lead, Admin) built around a 6-step daily routine. Shipped 10 releases in two weeks.",
          "Designed Ask Saarthi, an AI agent (27 tools, text and voice) that respects each user's role and changes records only after confirmation. 367 test questions, 264 of them adversarial, showed no data leaks.",
          "Delivered a warm-up gate (visit, like, comment) that unlocks a connection request only after real engagement, plus follow-up reminders at 3, 7 and 15 days.",
          "Delivered AI message drafting with Claude in 3 angles, with brand-voice checks. A person edits and sends every message.",
          "Strengthened 2FA, RBAC, rate limits and the audit trail. Automated tests went from 167 to 950+, with 80+ issues fixed.",
        ],
      },
      {
        name: "DPDP Compliance Platform",
        tagline: "AnoCloud's commercial compliance product",
        stack: ["Python", "FastAPI", "Next.js", "Firestore"],
        bullets: [
          "Lead development of the product, which checks businesses against India's data protection law (DPDP Act).",
          "Led the re-mapping of all 67 legal duties in the Act. The 18 core questions now cover 26 general duties, up from 9.",
          "Redesigned the customer journey, reviewer portal and PDF report. Automated tests went from about 900 to 2,500+.",
        ],
      },
      {
        name: "Retail Home Delivery Platform",
        tagline: "Retail chain client",
        stack: ["NestJS", "Next.js", "PostgreSQL", "AWS"],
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
