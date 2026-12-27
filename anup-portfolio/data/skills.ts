export type CategoryIcon =
  | "code"
  | "layout"
  | "server"
  | "database"
  | "cloud"
  | "bot"
  | "shield"
  | "workflow";

export interface Skill {
  name: string;
  /** Key into the icon map in components/sections/skills.tsx */
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: CategoryIcon;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "AI Engineering",
    icon: "bot",
    skills: [
      { name: "Claude API", icon: "claude" },
      { name: "Gemini API", icon: "gemini" },
      { name: "AI Agents" },
      { name: "Tool Calling" },
      { name: "LLM Evaluation" },
      { name: "Claude Code", icon: "claude" },
      { name: "Codex" },
      { name: "AI Coding Agents" },
      { name: "Spec-Driven Development" },
      { name: "AI Code Review" },
      { name: "Groq" },
      { name: "OpenRouter", icon: "openrouter" },
      { name: "Prompt Engineering" },
      { name: "Human-in-the-Loop AI" },
    ],
  },
  {
    title: "Product & Delivery",
    icon: "workflow",
    skills: [
      { name: "Interactive Prototyping" },
      { name: "System Design" },
      { name: "Security Review" },
      { name: "Phased Delivery" },
      { name: "Team Leadership" },
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Express.js", icon: "express" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "Prisma ORM", icon: "prisma" },
      { name: "Zod", icon: "zod" },
      { name: "Swagger / OpenAPI", icon: "swagger" },
    ],
  },
  {
    title: "Frontend & Mobile",
    icon: "layout",
    skills: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Redux Toolkit", icon: "redux" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "shadcn/ui" },
      { name: "Flutter", icon: "flutter" },
      { name: "React Native", icon: "react" },
    ],
  },
  {
    title: "Languages & Databases",
    icon: "database",
    skills: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "SQL" },
      { name: "Java" },
      { name: "C++", icon: "cpp" },
      { name: "Dart", icon: "dart" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Firestore", icon: "firestore" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      { name: "GCP Cloud Run", icon: "gcloud" },
      { name: "Cloud SQL", icon: "gcloud" },
      { name: "Compute Engine", icon: "gcloud" },
      { name: "AWS S3 / SES / SNS" },
      { name: "Docker", icon: "docker" },
      { name: "Nginx", icon: "nginx" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "CI/CD" },
      { name: "Git", icon: "git" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    title: "Testing & Security",
    icon: "shield",
    skills: [
      { name: "Playwright" },
      { name: "Vitest", icon: "vitest" },
      { name: "Jest", icon: "jest" },
      { name: "Postman", icon: "postman" },
      { name: "End-to-End Testing" },
      { name: "UAT" },
      { name: "RBAC" },
      { name: "OAuth 2.0" },
      { name: "JWT" },
      { name: "2FA" },
    ],
  },
];
