export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLinks {
  demo?: string;
  github?: string;
  caseStudy?: string;
  /** Related post on this site, e.g. "/blog/<slug>". */
  blog?: string;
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
    tagline: "Payroll, onboarding and exits in one system.",
    description:
      "A full HRMS for Indian companies, live and used by AnoCloud and its partner companies. I took over an existing project and restructured its codebase, designed a 75-screen prototype for 4 roles (Founder, HR, Manager, Employee), and took it to launch with 3 junior engineers and AI coding agents.",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "GCP"],
    highlights: [
      "Two-step payroll (HR prepares, Founder approves) prepares 500 employees in under 30 seconds, built to turn a 3–5 day Excel task into a same-day review",
      "Self-service joining links: about 30 minutes online instead of days of paper forms",
      "Checklist-driven exits with final pay held until clearance and relieving letters generated automatically",
      "Security reviews covering role-based access, 2FA and masked ID/bank data; 170+ issues found and fixed",
    ],
    metrics: [
      { value: "500 in <30s", label: "payroll run" },
      { value: "890+", label: "automated tests, up from 36" },
      { value: "75", label: "prototype screens" },
      { value: "170+", label: "issues fixed" },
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
    tagline: "AI drafts and suggests. A person decides.",
    description:
      "A sales outreach platform built around a 6-step daily routine for reps, leads and admins, live and used by AnoCloud and its partner companies. I re-architected the first version and designed Ask Saarthi, its AI agent. AI drafts messages in 3 angles with brand-voice checks, and a person sends every one.",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Claude API", "GCP"],
    highlights: [
      "Ask Saarthi: an AI agent with 27 tools, by text or voice, that respects each user's role and changes records only after confirmation",
      "Tested with 367 questions, 264 of them adversarial, with no data leaks",
      "Warm-up gate (visit, like, comment) unlocks a connection request only after real engagement",
      "AI message drafting in 3 angles with brand-voice checks and human-in-the-loop approval",
      "Follow-up reminders at 3, 7 and 15 days",
      "2FA, RBAC, rate limits and an audit trail",
    ],
    metrics: [
      { value: "950+", label: "automated tests, up from 167" },
      { value: "27", label: "AI agent tools" },
      { value: "57", label: "prototype screens" },
      { value: "80+", label: "issues fixed" },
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
    stack: ["NestJS", "Next.js", "PostgreSQL", "AWS"],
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
    links: { blog: "/blog/pos-sync-checkpoints-selective-repair" },
    featured: true,
    professional: true,
    images: [],
    gradient: "from-cyan-400/40 via-sky-500/30 to-indigo-500/30",
    monogram: "RD",
  },
  {
    slug: "dpdp-compliance-platform",
    title: "DPDP Compliance Platform",
    tagline: "India's data-privacy law as a guided check.",
    description:
      "AnoCloud's commercial product that checks businesses against India's Digital Personal Data Protection (DPDP) Act. I lead its development.",
    stack: ["Python", "FastAPI", "Next.js", "Firestore"],
    highlights: [
      "Led the re-mapping of all 67 legal duties in the Act; the 18 core questions now cover 26 general duties, up from 9",
      "Automated tests up from about 900 to 2,500+",
      "Redesigned the customer journey, reviewer portal and PDF report",
    ],
    metrics: [
      { value: "67", label: "legal duties mapped" },
      { value: "26", label: "general duties covered, up from 9" },
      { value: "2,500+", label: "automated tests" },
    ],
    links: { blog: "/blog/dpdp-rules-may-2027-engineering-checklist" },
    featured: true,
    professional: true,
    images: [],
    gradient: "from-sky-500/40 via-indigo-500/30 to-violet-500/30",
    monogram: "DP",
  },
  {
    slug: "ai-linkedin-content-assistant",
    title: "AI-Powered LinkedIn Content Assistant",
    tagline: "Generate, edit, schedule, and publish — from one knowledge base.",
    description:
      "Full-stack AI content platform to generate, edit, schedule, and publish LinkedIn content from a centralized knowledge base, with a provider-agnostic AI abstraction layer (Registry Pattern) integrating multiple LLM providers.",
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Gemini AI", "Docker"],
    highlights: [
      "Drafts posts from one central knowledge base",
      "Provider-agnostic AI layer (Gemini, with OpenAI/Claude support) — new-provider integration went from days to hours",
      "TipTap rich-text editor, drag-and-drop media, visual image/carousel designer, FullCalendar scheduling dashboard",
      "Dockerized services, scalable REST APIs, Swagger documentation",
    ],
    metrics: [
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
      "GST invoices generated as PDFs",
      "Real-time updates over WebSockets",
      "Used by 10+ companies",
    ],
    metrics: [{ value: "10+", label: "companies using it" }],
    links: { blog: "/blog/multi-tenant-saas-lessons" },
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
