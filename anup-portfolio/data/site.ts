/**
 * Single source of truth for personal/site data.
 */
export const site = {
  name: "Anup Kumar Shaw",
  firstName: "Anup",
  initials: "AKS",
  title: "Full-Stack Software Engineer | AI Applications",
  headline: "Full-stack products and AI agents, taken to launch",
  /** Word(s) in the headline rendered with the animated gradient. */
  headlineHighlight: "Full-stack",
  roles: [
    "Full-Stack Software Engineer | AI Applications",
    "Lead of 3 Junior Engineers",
    "Google Cloud Certified Architect",
  ],
  summary:
    "Full-stack software engineer with 2+ years building web and AI products in TypeScript, NestJS, Next.js, PostgreSQL and GCP. Leads 3 junior engineers, guiding them on their projects. Delivered Karmik (HRMS) and Saarthi (AI sales), both live at AnoCloud and its partner companies. 4× Google Cloud certified.",
  intro:
    "I take products to launch with a small team of engineers and AI coding agents, using one repeatable process: PRD, prototype, review, phased plan, AI-assisted build, tests, launch.",
  shortBio:
    "Full-Stack Software Engineer | AI Applications. Building products and AI agents with NestJS, Next.js, PostgreSQL and GCP.",
  url: "https://anupshaw-portfolio.netlify.app",
  email: "anupshaw1603@gmail.com",
  phone: "+91 84820 22122",
  phoneHref: "tel:+918482022122",
  location: "Howrah, West Bengal, India",
  availability: "Open to opportunities",
  // Google Drive resume — opens in Drive's viewer (view + download in one
  // place, and updatable without redeploying). The `download` attribute is
  // ignored cross-origin, so links to this open in a new tab instead.
  resumeUrl:
    "https://drive.google.com/file/d/1vN0IrtpXDipUH_f5mUZdg8qW5E1CSYYb/view?usp=drive_link",
  // Local fallback copy in /public — not currently linked, but kept in sync.
  resumeLocalUrl: "/resume.pdf",
  // Real portrait (café photo). The illustrated fallback lives at
  // /images/avatar.svg if a stylized look is ever wanted instead.
  profileImage: "/images/profile.jpg",
  social: {
    github: "https://github.com/Anup1603",
    linkedin: "https://www.linkedin.com/in/anupkumarshaw/",
    leetcode: "https://leetcode.com/u/anupshaw1603/",
  },
  company: {
    name: "AnoCloud",
    url: "https://www.anocloud.in/",
  },
  // Flip to true once real testimonials are added in data/testimonials.ts.
  showTestimonials: false,
  heroBadges: ["NestJS", "Next.js", "GCP", "PostgreSQL", "Claude Code", "Prisma"],
  heroStats: [
    { value: 10, suffix: "+", label: "Companies using my work", decimals: 0 },
    { value: 3.6, suffix: "M+", label: "POS receipts synced", decimals: 1 },
    { value: 4300, suffix: "+", label: "Automated tests across 3 products", decimals: 0 },
    { value: 4, suffix: "×", label: "Google Cloud Certified", decimals: 0 },
  ],
};

export type SiteConfig = typeof site;
