/**
 * "How I ship" — the reusable delivery pattern shown as a scroll-driven
 * walkthrough, and reused by the idea → plan demo. Product-agnostic on
 * purpose: the same steps apply to any project.
 * The artifact for each step is drawn in components/sections/process.tsx.
 */
export type ProcessStepId =
  | "prd"
  | "prototype"
  | "review"
  | "plan"
  | "build"
  | "test"
  | "launch";

export interface ProcessStep {
  id: ProcessStepId;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    id: "prd",
    title: "PRD",
    description:
      "Start from the problem, not the stack: who uses it, what they do every day, and what “done” means.",
  },
  {
    id: "prototype",
    title: "Prototype",
    description:
      "Click through every screen for every role before writing backend code. Cheap to change now, expensive later.",
  },
  {
    id: "review",
    title: "Architecture & security review",
    description:
      "Decide the system shape and the threat model up front: roles and access, authentication, sensitive data, audit trail.",
  },
  {
    id: "plan",
    title: "Phased plan",
    description:
      "Split the build into waves of small, testable tasks, so AI agents get clear specs and humans get reviewable diffs.",
  },
  {
    id: "build",
    title: "AI-assisted build",
    description:
      "Engineers and AI coding agents work through the plan. Agents write code against the spec; people review every change.",
  },
  {
    id: "test",
    title: "Testing",
    description:
      "Backend tests, browser tests and UAT gate every wave. Nothing moves forward on a red build.",
  },
  {
    id: "launch",
    title: "Launch",
    description:
      "Ship to real users with monitoring, a rollback plan and a feedback loop, then start the next wave.",
  },
];
