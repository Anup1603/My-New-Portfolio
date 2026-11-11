"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { Bot, Check, FileText, Rocket, ShieldCheck, User } from "lucide-react";
import { processSteps, type ProcessStepId } from "@/data/process";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";

const HEADING = "From PRD to launch, the AI‑native way"; // non-breaking hyphen
const INTRO = "One repeatable pattern I use on every project, from a one-page idea to a live product.";

/* ------------------------------------------------------------------ */
/* Artifacts — a reusable template for each step (no specific product) */
/* ------------------------------------------------------------------ */

function Line({ w, className }: { w: string; className?: string }) {
  return <div className={cn("h-2 rounded-full bg-foreground/10", className)} style={{ width: w }} />;
}

function CheckRow({ label, i }: { label: string; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 + i * 0.08 }}
      className="flex items-center gap-2.5 text-sm"
    >
      <ShieldCheck className="size-4 text-success" aria-hidden />
      {label}
    </motion.li>
  );
}

function PrdArtifact() {
  const sections = [
    ["Users & roles", "Who uses it, and what can each role do?"],
    ["Daily jobs", "What do they do every day, step by step?"],
    ["Constraints", "Data, compliance, integrations, budget"],
    ["Out of scope", "What we are deliberately not building"],
  ];
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm font-medium">
        <FileText className="size-4 text-primary" aria-hidden />
        prd.md
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        {sections.map(([title, hint]) => (
          <div key={title} className="rounded-lg border border-border bg-elevated/60 px-3 py-2.5">
            <p className="font-medium">{title}</p>
            <p className="mt-1 text-muted-foreground">{hint}</p>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs text-primary">
        Definition of done: a measurable outcome a real user notices
      </div>
    </div>
  );
}

function PrototypeArtifact() {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium">Clickable prototype</p>
        <p className="font-mono text-xs text-muted-foreground">every screen · every role</p>
      </div>
      <div className="mt-4 grid grid-cols-8 gap-1.5">
        {Array.from({ length: 32 }, (_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.012, duration: 0.25 }}
            className={cn(
              "aspect-square rounded-md border border-border",
              i % 7 === 0 ? "bg-primary/30" : i % 5 === 0 ? "bg-accent-violet/20" : "bg-elevated"
            )}
          />
        ))}
      </div>
      <div className="mt-4 space-y-2">
        <Line w="80%" />
        <Line w="55%" />
      </div>
    </div>
  );
}

function ReviewArtifact() {
  const checks = ["Roles & access (RBAC)", "Authentication & 2FA", "Sensitive data masked", "Audit trail for key actions"];
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2 text-xs font-medium">
        {["Web app", "API", "Database"].map((box, i) => (
          <div key={box} className="flex flex-1 items-center gap-2">
            <div className="flex-1 rounded-lg border border-border bg-elevated/70 px-2 py-3 text-center">
              {box}
            </div>
            {i < 2 ? <span className="text-muted-foreground">→</span> : null}
          </div>
        ))}
      </div>
      <p className="text-center font-mono text-[11px] text-muted-foreground">
        one validation schema shared by app and API
      </p>
      <ul className="space-y-2">
        {checks.map((c, i) => (
          <CheckRow key={c} label={c} i={i} />
        ))}
      </ul>
    </div>
  );
}

function PlanArtifact() {
  const waves = [
    ["Wave 1", "Foundations: auth, roles, data model", 100],
    ["Wave 2", "The core daily workflow", 100],
    ["Wave 3", "Integrations & notifications", 60],
    ["Wave 4", "Reports, polish, hardening", 15],
  ] as const;
  return (
    <div className="space-y-3">
      {waves.map(([wave, label, pct], i) => (
        <div key={wave} className="rounded-lg border border-border bg-elevated/50 p-3">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-mono text-muted-foreground">{wave}</span>
            <span className="text-right font-medium">{label}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <motion.div
              className={cn("h-full rounded-full", pct === 100 ? "bg-success" : "bg-primary")}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">Each task: small, specced, testable in isolation.</p>
    </div>
  );
}

function BuildArtifact() {
  const log = [
    { who: "agent", text: "task 2.3 · core workflow endpoint" },
    { who: "agent", text: "wrote tests · all passing" },
    { who: "human", text: "review: missing role check — fix" },
    { who: "agent", text: "added role guard + a test for it" },
    { who: "human", text: "approved · merged" },
  ];
  return (
    <div className="rounded-xl border border-border bg-background/80 p-4 font-mono text-xs">
      {log.map((line, i) => (
        <motion.div
          key={line.text}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 + i * 0.25 }}
          className="flex items-start gap-2 py-1"
        >
          {line.who === "agent" ? (
            <Bot className="mt-0.5 size-3.5 shrink-0 text-accent-violet" aria-label="AI agent" />
          ) : (
            <User className="mt-0.5 size-3.5 shrink-0 text-accent-cyan" aria-label="Engineer" />
          )}
          <span className={line.who === "human" ? "text-foreground" : "text-muted-foreground"}>
            {line.text}
          </span>
        </motion.div>
      ))}
      <p className="mt-2 border-t border-border pt-2 font-sans text-[11px] text-muted-foreground">
        Example loop · agents write, people review every change
      </p>
    </div>
  );
}

function TestArtifact() {
  const gates = ["API & unit tests", "Browser end-to-end tests", "Security checks", "UAT sign-off"];
  return (
    <div>
      <ul className="space-y-2">
        {gates.map((g, i) => (
          <motion.li
            key={g}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.12 }}
            className="flex items-center justify-between rounded-lg border border-border bg-elevated/50 px-3 py-2.5 text-sm"
          >
            {g}
            <span className="inline-flex items-center gap-1 text-xs text-success">
              <Check className="size-3.5" aria-hidden />
              pass
            </span>
          </motion.li>
        ))}
      </ul>
      <div className="mt-4 rounded-lg bg-success/10 px-3 py-2 font-mono text-xs text-success">
        red build = no merge · every wave, not just at the end
      </div>
    </div>
  );
}

function LaunchArtifact() {
  const items = ["Monitoring & alerts", "Rollback plan", "Docs & handover", "Feedback loop → next wave"];
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", bounce: 0.3 }}
        className="flex items-center justify-between rounded-xl border border-border bg-elevated/50 p-4"
      >
        <div>
          <p className="font-semibold">your-product</p>
          <p className="text-xs text-muted-foreground">in front of real users</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success">
          <span className="size-1.5 rounded-full bg-success" />
          Live
        </span>
      </motion.div>
      <ul className="space-y-2">
        {items.map((c, i) => (
          <CheckRow key={c} label={c} i={i} />
        ))}
      </ul>
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <Rocket className="size-3.5 text-primary" aria-hidden />
        Launch is the start of the next loop, not the end
      </p>
    </div>
  );
}

const artifacts: Record<ProcessStepId, () => React.ReactElement> = {
  prd: PrdArtifact,
  prototype: PrototypeArtifact,
  review: ReviewArtifact,
  plan: PlanArtifact,
  build: BuildArtifact,
  test: TestArtifact,
  launch: LaunchArtifact,
};

function ArtifactPanel({ index }: { index: number }) {
  const step = processSteps[index];
  const Artifact = artifacts[step.id];
  return (
    <div className="spotlight relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-2xl shadow-indigo-500/5 sm:p-8">
      <div className="aurora-gradient absolute inset-x-0 top-0 h-px opacity-60" aria-hidden />
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Step {index + 1} / {processSteps.length}
      </p>
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="mt-4 min-h-72"
        >
          <Artifact />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(processSteps.length - 1, Math.floor(v * processSteps.length));
    setActive((prev) => (prev === next ? prev : next));
  });

  return (
    <section id="process" className="relative">
      {/* Desktop: a tall track; the inner panel pins while you scroll through it. */}
      <div ref={trackRef} className="relative hidden lg:block" style={{ height: `${processSteps.length * 70}vh` }}>
        <div className="sticky top-16 flex h-[calc(100vh-4rem)] items-center">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_1.05fr] items-center gap-16 px-6">
            <div>
              <SectionHeading
                eyebrow="How I ship"
                title={HEADING}
                description={`${INTRO} Scroll to walk through it.`}
                align="left"
                className="mb-8 md:mb-8"
              />
              <ol className="relative space-y-1">
                <span className="absolute bottom-3 left-2.75 top-3 w-px bg-border" aria-hidden />
                <motion.span
                  className="aurora-gradient absolute left-2.75 top-3 w-px origin-top"
                  style={{ scaleY: progress, height: "calc(100% - 1.5rem)" }}
                  aria-hidden
                />
                {processSteps.map((step, i) => {
                  const state = i < active ? "done" : i === active ? "active" : "todo";
                  return (
                    <li key={step.id} className="relative pl-10">
                      <span
                        className={cn(
                          "absolute left-0 top-2 flex size-6 items-center justify-center rounded-full border text-[10px] font-semibold transition-colors duration-300",
                          state === "active" && "aurora-gradient border-transparent text-white",
                          state === "done" && "border-success/40 bg-success/15 text-success",
                          state === "todo" && "border-border bg-card text-muted-foreground"
                        )}
                      >
                        {state === "done" ? <Check className="size-3" aria-hidden /> : i + 1}
                      </span>
                      <div className={cn("rounded-xl px-3 py-2 transition-colors duration-300", state === "active" && "bg-elevated/70")}>
                        <p
                          className={cn(
                            "font-medium transition-colors duration-300",
                            state === "todo" ? "text-muted-foreground" : "text-foreground"
                          )}
                        >
                          {step.title}
                        </p>
                        <AnimatePresence initial={false}>
                          {state === "active" ? (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden text-sm leading-relaxed text-muted-foreground"
                            >
                              <span className="block pt-1">{step.description}</span>
                            </motion.p>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
            <ArtifactPanel index={active} />
          </div>
        </div>
      </div>

      {/* Mobile & tablet: a plain stacked list, no scroll pinning. */}
      <div className="mx-auto max-w-6xl px-6 py-20 lg:hidden">
        <SectionHeading eyebrow="How I ship" title={HEADING} description={INTRO} />
        <ol className="space-y-6">
          {processSteps.map((step, i) => {
            const Artifact = artifacts[step.id];
            return (
              <Reveal key={step.id}>
                <li className="spotlight rounded-2xl border border-border bg-card p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  <div className="mt-5">
                    <Artifact />
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
