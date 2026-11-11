/**
 * Single source of truth for personal/site data.
 */
export const site = {
  name: "Anup Kumar Shaw",
  firstName: "Anup",
  initials: "AKS",
  title: "AI-Native Software Engineer",
  headline: "Taking products from PRD to launch, the AI-Native way",
  /** Word(s) in the headline rendered with the animated gradient. */
  headlineHighlight: "AI-Native",
  roles: [
    "AI-Native Software Engineer",
    "Full-Stack Engineer",
    "Product Builder, PRD → Launch",
    "Google Cloud Certified Architect",
  ],
  summary:
    "AI-Native Software Engineer with 2+ years building full-stack platforms with TypeScript, NestJS, Next.js, PostgreSQL and GCP. Leads products from requirements to launch with a small team and AI coding agents, across retail, healthcare, finance, HR and sales. 4× Google Cloud certified.",
  intro:
    "I lead products from requirements to launch with a small team of engineers and AI coding agents, using one repeatable process: PRD, prototype, review, phased plan, AI-assisted build, tests, launch.",
  shortBio:
    "AI-native software engineer taking full-stack products from PRD to launch with NestJS, Next.js, PostgreSQL and GCP.",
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
  // Used by the GitHub activity section (contribution calendar + stats).
  githubUsername: "Anup1603",
  social: {
    github: "https://github.com/Anup1603",
    linkedin: "https://www.linkedin.com/in/anupkumarshaw/",
    leetcode: "https://leetcode.com/u/anupshaw1603/",
  },
  company: {
    name: "Anocloud",
    url: "https://www.anocloud.in/",
  },
  // Flip to true once real testimonials are added in data/testimonials.ts.
  showTestimonials: false,
  heroBadges: ["NestJS", "Next.js", "GCP", "PostgreSQL", "Claude Code", "Prisma"],
  heroStats: [
    { value: 10, suffix: "+", label: "Companies using my work", decimals: 0 },
    { value: 3.6, suffix: "M+", label: "POS receipts synced", decimals: 1 },
    { value: 1400, suffix: "+", label: "Automated tests shipped", decimals: 0 },
    { value: 4, suffix: "×", label: "Google Cloud Certified", decimals: 0 },
  ],
};

export type SiteConfig = typeof site;
