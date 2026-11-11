export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLinks {
  demo?: string;
  github?: string;
  caseStudy?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  links: ProjectLinks;
  featured: boolean;
  professional?: boolean;
  /** Optional real screenshot in /public/images/projects — falls back to a gradient placeholder. */
  image?: string;
  /**
   * Gallery shown in the project detail modal. Currently branded mock-UI
   * placeholders — swap for real screenshots in /public/images/projects/<slug>/.
   */
  images: string[];
  /** Tailwind gradient classes for the placeholder artwork. */
  gradient: string;
  monogram: string;
}

export const projects: Project[] = [
  {
    slug: "karmik-hrms",
    title: "Karmik — HRMS for Indian Companies",
    tagline: "Payroll, onboarding and exits, from PRD to launch.",
    description:
      "A full HRMS for Indian companies, live at AnoCloud and its partner companies. I designed a 53-screen prototype for 4 roles (Founder, HR, Manager, Employee), architected the system and led 3 engineers and AI coding agents through launch.",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "GCP"],
    highlights: [
      "Two-step payroll (HR prepares, Founder approves) processes 500 employees in under 30 seconds, turning a 3–5 day Excel task into a same-day review",
      "Self-service joining links: new joiners finish onboarding in about 30 minutes instead of days of paper forms",
      "Checklist-driven exits with final pay held until clearance and relieving letters generated automatically",
      "Security reviews covering role-based access, 2FA and masked ID/bank data; salaries visible only by role level",
    ],
    metrics: [
      { value: "500 in <30s", label: "payroll run" },
      { value: "798", label: "tests passing at launch" },
      { value: "53", label: "prototype screens" },
    ],
    links: {},
    featured: true,
    professional: true,
    images: [],
    gradient: "from-indigo-500/40 via-violet-500/30 to-cyan-400/30",
    monogram: "KA",
  },
  {
    slug: "saarthi-sales-outreach",
    title: "Saarthi — AI-Assisted Sales Outreach",
    tagline: "AI drafts the message. A human approves it.",
    description:
      "A sales outreach platform built around a 6-step daily routine for reps, leads and admins. AI drafts messages in 3 angles with brand-voice checks, and every message is approved by a person before it goes out.",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Groq"],
    highlights: [
      "Warm-up gate (visit, like, comment) unlocks a connection request only after real engagement",
      "AI message drafting in 3 angles with brand-voice checks and human-in-the-loop approval",
      "Follow-up reminders at 3, 7 and 15 days",
      "2FA, RBAC, rate limits and an audit trail for DPDP Act compliance",
    ],
    metrics: [
      { value: "700+", label: "tests (~75% coverage)" },
      { value: "18", label: "prototype screens" },
      { value: "62", label: "issues fixed pre-launch" },
    ],
    links: {},
    featured: true,
    professional: true,
    images: [],
    gradient: "from-violet-500/40 via-fuchsia-500/25 to-indigo-500/30",
    monogram: "SA",
  },
  {
    slug: "retail-home-delivery-platform",
    title: "Retail Home Delivery Platform",
    tagline: "POS receipts in, home deliveries out.",
    description:
      "A home delivery platform for a retail chain client. Store POS sales sync every 20 minutes, customers book delivery against their receipts, and the business gets daily SAP stock snapshots and KPI dashboards.",
    stack: ["NestJS", "Next.js", "Flutter", "PostgreSQL", "AWS"],
    highlights: [
      "Built the POS sync service with checkpoint/resume and selective repair, syncing every 20 minutes",
      "Set up the NestJS backend, AWS S3 storage and admin web; linked POS receipts to delivery bookings",
      "Daily SAP stock snapshots and KPI queries for sales, stock-outs and supplier fill rates",
      "Tested the customer, staff and driver apps end to end, finding and fixing bugs",
    ],
    metrics: [
      { value: "3.6M+", label: "receipts synced" },
      { value: "20 min", label: "sync interval" },
    ],
    links: {},
    featured: true,
    professional: true,
    images: [],
    gradient: "from-cyan-400/40 via-sky-500/30 to-indigo-500/30",
    monogram: "RD",
  },
  {
    slug: "ai-linkedin-content-assistant",
    title: "AI-Powered LinkedIn Content Assistant",
    tagline: "Generate, edit, schedule, and publish — from one knowledge base.",
    description:
      "Full-stack AI content platform to generate, edit, schedule, and publish LinkedIn content from a centralized knowledge base, with a provider-agnostic AI abstraction layer (Registry Pattern) integrating multiple LLM providers.",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Gemini AI", "Docker"],
    highlights: [
      "Cut content-drafting time by ~70% with knowledge-base-driven generation",
      "Provider-agnostic AI layer (Gemini, with OpenAI/Claude support) — new-provider integration went from days to hours",
      "TipTap rich-text editor, drag-and-drop media, visual image/carousel designer, FullCalendar scheduling dashboard",
      "Dockerized services, scalable REST APIs, Swagger documentation",
    ],
    metrics: [
      { value: "~70%", label: "drafting time saved" },
      { value: "Hours", label: "to add an LLM provider" },
    ],
    links: {},
    featured: false,
    image: "/images/projects/ai-linkedin-content-assistant/shot-1.svg",
    images: [
      "/images/projects/ai-linkedin-content-assistant/shot-1.svg",
      "/images/projects/ai-linkedin-content-assistant/shot-2.svg",
      "/images/projects/ai-linkedin-content-assistant/shot-3.svg",
    ],
    gradient: "from-indigo-500/40 via-violet-500/30 to-cyan-400/30",
    monogram: "AI",
  },
  {
    slug: "multi-tenant-invoice-platform",
    title: "Multi-Tenant Invoice Generation Platform",
    tagline: "GST invoicing with separate data per company.",
    description:
      "A GST invoicing platform for the finance sector where every company's data is kept separate. Used by 10+ companies.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "WebSockets", "Docker", "GCP"],
    highlights: [
      "Tenant data isolation enforced at the service and data layers",
      "GST-compliant PDF invoice generation",
      "Real-time updates over WebSockets",
      "Used by 10+ companies",
    ],
    metrics: [{ value: "10+", label: "companies using it" }],
    links: {},
    featured: false,
    professional: true,
    image: "/images/projects/multi-tenant-invoice-platform/shot-1.svg",
    images: [
      "/images/projects/multi-tenant-invoice-platform/shot-1.svg",
      "/images/projects/multi-tenant-invoice-platform/shot-2.svg",
      "/images/projects/multi-tenant-invoice-platform/shot-3.svg",
    ],
    gradient: "from-cyan-400/40 via-indigo-500/30 to-violet-500/30",
    monogram: "IN",
  },
  {
    slug: "hospital-visitor-tracking",
    title: "Hospital Visitor Tracking System",
    tagline: "QR gate passes for multi-branch hospital chains.",
    description:
      "A visitor tracking system for multi-branch hospital chains, built around QR gate passes that carry the visitor's photo.",
    stack: ["NestJS", "Next.js", "Prisma", "GCP"],
    highlights: [
      "QR gate passes with visitor photos",
      "Works across multiple hospital branches",
      "NestJS API with a Prisma/SQL data layer, deployed on GCP",
    ],
    metrics: [{ value: "Multi-branch", label: "hospital chains" }],
    links: {},
    featured: false,
    professional: true,
    image: "/images/projects/hospital-visitor-tracking/shot-1.svg",
    images: [
      "/images/projects/hospital-visitor-tracking/shot-1.svg",
      "/images/projects/hospital-visitor-tracking/shot-2.svg",
      "/images/projects/hospital-visitor-tracking/shot-3.svg",
    ],
    gradient: "from-violet-500/40 via-indigo-500/30 to-cyan-400/30",
    monogram: "HV",
  },
];

export const allTechnologies = Array.from(
  new Set(projects.flatMap((p) => p.stack))
).sort();
