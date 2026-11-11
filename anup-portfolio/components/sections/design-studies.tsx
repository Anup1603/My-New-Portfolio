"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  FlaskConical,
  IndianRupee,
  LayoutGrid,
  Network,
  Pause,
  Play,
  Scale,
  Square,
  Ticket,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  designStudies,
  type ArchNode,
  type DesignStudy,
  type NodeKind,
} from "@/data/design-studies";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { Card } from "@/components/ui/card";

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const studyIcons: Record<DesignStudy["icon"], LucideIcon> = {
  payments: IndianRupee,
  agents: Bot,
  editor: Users,
  tickets: Ticket,
};

const kindStyle: Record<NodeKind, { color: string; label: string }> = {
  client: { color: "#22d3ee", label: "Client" },
  edge: { color: "#a78bfa", label: "Edge / gateway" },
  service: { color: "#6366f1", label: "Service" },
  ai: { color: "#f472b6", label: "AI / ML" },
  data: { color: "#34d399", label: "Data store" },
  async: { color: "#fbbf24", label: "Async / jobs" },
  external: { color: "#94a3b8", label: "External" },
};

const tabs = [
  { id: "architecture", label: "Architecture", icon: Network },
  { id: "prd", label: "PRD", icon: FileText },
  { id: "screens", label: "Screens", icon: LayoutGrid },
  { id: "decisions", label: "Decisions", icon: Scale },
  { id: "failures", label: "Failure modes", icon: AlertTriangle },
  { id: "plan", label: "Plan & tests", icon: FlaskConical },
] as const;
type TabId = (typeof tabs)[number]["id"];

/* ------------------------------------------------------------------ */
/* Architecture diagram                                                */
/* ------------------------------------------------------------------ */

const NODE_W = 168;
const NODE_H = 56;

/** Point where the segment from `a` to `b` leaves the box centred on `a`. */
function boxExit(a: ArchNode, b: ArchNode) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const hw = NODE_W / 2 + 4;
  const hh = NODE_H / 2 + 4;
  const t = Math.min(dx === 0 ? Infinity : hw / Math.abs(dx), dy === 0 ? Infinity : hh / Math.abs(dy));
  return { x: a.x + dx * t, y: a.y + dy * t };
}

function edgeKey(a: string, b: string) {
  return [a, b].sort().join("|");
}

function ArchitectureView({ study }: { study: DesignStudy }) {
  const { nodes, edges, flows } = study.architecture;
  const reduced = useReducedMotion();
  const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const edgeSet = useMemo(() => new Set(edges.map((e) => edgeKey(e.from, e.to))), [edges]);

  const [selected, setSelected] = useState<string | null>(null);
  const [flowId, setFlowId] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const flow = flows.find((f) => f.id === flowId) ?? null;
  const atEnd = flow ? step >= flow.steps.length - 1 : true;
  const isPlaying = playing && !atEnd;

  // Auto-advance while playing; stops itself at the last step.
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => setStep((s) => s + 1), 2300);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const current = flow ? flow.steps[step] : null;
  const prev = flow && step > 0 ? flow.steps[step - 1] : null;
  const activeNode = current?.node ?? null;
  const travel =
    prev && current && prev.node !== current.node && edgeSet.has(edgeKey(prev.node, current.node))
      ? { from: byId[prev.node], to: byId[current.node] }
      : null;
  const visited = flow ? new Set(flow.steps.slice(0, step + 1).map((s) => s.node)) : null;

  const focusNode = activeNode ? byId[activeNode] : selected ? byId[selected] : null;

  function startFlow(id: string) {
    setFlowId(id);
    setStep(0);
    setPlaying(true);
    setSelected(null);
  }

  function stopFlow() {
    setFlowId(null);
    setPlaying(false);
  }

  return (
    <div className="space-y-4">
      <div className="min-w-0">
        {/* Flow controls */}
        <div className="flex flex-wrap items-center gap-2">
          {flows.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => startFlow(f.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                flowId === f.id
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              <Play className="size-3" aria-hidden />
              Trace: {f.name}
            </button>
          ))}
          {flow ? (
            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.max(0, s - 1));
                }}
                disabled={step === 0}
                aria-label="Previous step"
                className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground disabled:opacity-40"
              >
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => (atEnd ? startFlow(flow.id) : setPlaying((p) => !p))}
                aria-label={isPlaying ? "Pause" : atEnd ? "Replay" : "Play"}
                className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                {isPlaying ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.min(flow.steps.length - 1, s + 1));
                }}
                disabled={atEnd}
                aria-label="Next step"
                className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground disabled:opacity-40"
              >
                <ChevronRight className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={stopFlow}
                aria-label="Stop trace"
                className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
              >
                <Square className="size-3" aria-hidden />
              </button>
            </div>
          ) : null}
        </div>

        <p className="mt-3 text-[11px] text-muted-foreground md:hidden">Swipe sideways to see the whole diagram →</p>

        {/* Diagram (scrolls sideways on small screens rather than shrinking text) */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-background/60">
          <svg
            viewBox="0 0 960 540"
            className="block w-full min-w-190"
            role="group"
            aria-label={`${study.title} architecture diagram`}
          >
            <defs>
              <marker id={`arrow-${study.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" className="fill-muted-foreground" opacity="0.6" />
              </marker>
              <pattern id={`grid-${study.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" className="fill-foreground" opacity="0.06" />
              </pattern>
            </defs>
            <rect width="960" height="540" fill={`url(#grid-${study.id})`} />

            {/* Edges */}
            {edges.map((e) => {
              const a = byId[e.from];
              const b = byId[e.to];
              const s = boxExit(a, b);
              const t = boxExit(b, a);
              const hot = travel && edgeKey(travel.from.id, travel.to.id) === edgeKey(e.from, e.to);
              return (
                <line
                  key={`${e.from}-${e.to}`}
                  x1={s.x}
                  y1={s.y}
                  x2={t.x}
                  y2={t.y}
                  className={hot ? "stroke-primary" : "stroke-muted-foreground"}
                  strokeOpacity={hot ? 1 : 0.35}
                  strokeWidth={hot ? 2.5 : 1.5}
                  strokeDasharray={hot ? "6 5" : undefined}
                  markerEnd={`url(#arrow-${study.id})`}
                >
                  {hot && !reduced ? (
                    <animate attributeName="stroke-dashoffset" from="22" to="0" dur="0.6s" repeatCount="indefinite" />
                  ) : null}
                </line>
              );
            })}

            {/* Travelling packet */}
            {travel && !reduced ? (
              <motion.circle
                key={`packet-${step}`}
                r={6}
                className="fill-primary"
                initial={{ cx: travel.from.x, cy: travel.from.y, opacity: 0 }}
                animate={{ cx: travel.to.x, cy: travel.to.y, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
            ) : null}

            {/* Nodes */}
            {nodes.map((n) => {
              const style = kindStyle[n.kind];
              const isActive = activeNode === n.id;
              const isSelected = !flow && selected === n.id;
              const dim = visited && !visited.has(n.id);
              return (
                <g
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${n.label}, ${n.tech}`}
                  onClick={() => {
                    stopFlow();
                    setSelected(n.id);
                  }}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      stopFlow();
                      setSelected(n.id);
                    }
                  }}
                  className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-primary"
                  style={{ opacity: dim ? 0.35 : 1, transition: "opacity 300ms" }}
                >
                  {isActive ? (
                    <rect
                      x={n.x - NODE_W / 2 - 6}
                      y={n.y - NODE_H / 2 - 6}
                      width={NODE_W + 12}
                      height={NODE_H + 12}
                      rx={14}
                      fill={style.color}
                      opacity={0.18}
                    >
                      {!reduced ? (
                        <animate attributeName="opacity" values="0.1;0.3;0.1" dur="1.6s" repeatCount="indefinite" />
                      ) : null}
                    </rect>
                  ) : null}
                  <rect
                    x={n.x - NODE_W / 2}
                    y={n.y - NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx={10}
                    className="fill-card"
                    stroke={style.color}
                    strokeOpacity={isActive || isSelected ? 1 : 0.55}
                    strokeWidth={isActive || isSelected ? 2.5 : 1.25}
                  />
                  <rect x={n.x - NODE_W / 2} y={n.y - NODE_H / 2 + 12} width={3} height={NODE_H - 24} rx={1.5} fill={style.color} />
                  <text x={n.x - NODE_W / 2 + 14} y={n.y - 3} fontSize={13.5} fontWeight={600} className="fill-foreground">
                    {n.label}
                  </text>
                  <text x={n.x - NODE_W / 2 + 14} y={n.y + 15} fontSize={11} className="fill-muted-foreground">
                    {n.tech}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Legend */}
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground" aria-label="Legend">
          {(Object.keys(kindStyle) as NodeKind[])
            .filter((k) => nodes.some((n) => n.kind === k))
            .map((k) => (
              <li key={k} className="inline-flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm" style={{ background: kindStyle[k].color }} />
                {kindStyle[k].label}
              </li>
            ))}
        </ul>
      </div>

      {/* Detail panel: trace step on the left, component detail on the right */}
      <div
        className="grid min-h-36 gap-5 rounded-xl border border-border bg-elevated/40 p-5 md:grid-cols-2"
        aria-live="polite"
      >
        <div>
          {flow && current ? (
            <>
              <p className="font-mono text-[11px] uppercase tracking-widest text-primary">
                {flow.name} · step {step + 1}/{flow.steps.length}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{current.caption}</p>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-foreground/10">
                <motion.div
                  className="aurora-gradient h-full"
                  animate={{ width: `${((step + 1) / flow.steps.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </>
          ) : (
            <p className="text-xs text-muted-foreground">
              Press <span className="font-medium text-foreground">Trace</span> to follow a request through the
              system, or click any component.
            </p>
          )}
        </div>

        <div className="border-t border-border pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
          <AnimatePresence mode="wait">
            {focusNode ? (
              <motion.div
                key={focusNode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="flex items-center gap-2 font-semibold">
                  <span className="size-2.5 rounded-sm" style={{ background: kindStyle[focusNode.kind].color }} />
                  {focusNode.label}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                  {kindStyle[focusNode.kind].label} · {focusNode.tech}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{focusNode.desc}</p>
              </motion.div>
            ) : (
              <p key="hint" className="text-xs text-muted-foreground">
                Component details appear here.
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Other tabs                                                          */
/* ------------------------------------------------------------------ */

function PrdView({ study }: { study: DesignStudy }) {
  const { prd } = study;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-5">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Problem</h4>
          <p className="mt-2 leading-relaxed">{prd.problem}</p>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Users & what they need</h4>
          <ul className="mt-2 divide-y divide-border rounded-xl border border-border">
            {prd.users.map((u) => (
              <li key={u.role} className="flex flex-col gap-0.5 px-4 py-2.5 text-sm sm:flex-row sm:gap-4">
                <span className="shrink-0 font-medium sm:w-44">{u.role}</span>
                <span className="text-muted-foreground">{u.needs}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="space-y-5">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Success criteria</h4>
          <ul className="mt-2 space-y-2">
            {prd.goals.map((g) => (
              <li key={g} className="flex gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                {g}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Out of scope</h4>
          <ul className="mt-2 space-y-2">
            {prd.nonGoals.map((g) => (
              <li key={g} className="flex gap-2.5 text-sm text-muted-foreground">
                <X className="mt-0.5 size-4 shrink-0" aria-hidden />
                {g}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ScreensView({ study }: { study: DesignStudy }) {
  return (
    <div className="space-y-5">
      {study.screens.map((group) => (
        <div key={group.role}>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{group.role}</h4>
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {group.items.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="overflow-hidden rounded-lg border border-border bg-elevated/40"
              >
                <div className="flex gap-1 border-b border-border px-2 py-1.5">
                  <span className="size-1.5 rounded-full bg-foreground/20" />
                  <span className="size-1.5 rounded-full bg-foreground/20" />
                  <span className="size-1.5 rounded-full bg-foreground/20" />
                </div>
                <div className="space-y-1.5 p-3">
                  <p className="text-xs font-medium">{item}</p>
                  <div className="h-1.5 w-4/5 rounded-full bg-foreground/10" />
                  <div className="h-1.5 w-3/5 rounded-full bg-foreground/10" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DecisionsView({ study }: { study: DesignStudy }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {study.decisions.map((d) => (
        <div key={d.question} className="rounded-xl border border-border bg-elevated/30 p-5">
          <p className="font-semibold">{d.question}</p>
          <p className="mt-3 inline-flex items-start gap-2 rounded-lg bg-primary/10 px-3 py-2 text-sm text-primary">
            <ArrowRight className="mt-0.5 size-4 shrink-0" aria-hidden />
            {d.choice}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">Why: </span>
            {d.why}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-amber-500 dark:text-amber-300">Trade-off: </span>
            {d.tradeoff}
          </p>
        </div>
      ))}
    </div>
  );
}

function FailuresView({ study }: { study: DesignStudy }) {
  return (
    <ul className="divide-y divide-border rounded-xl border border-border">
      {study.failures.map((f) => (
        <li key={f.scenario} className="grid gap-2 px-5 py-4 text-sm md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.3fr)] md:items-center md:gap-4">
          <span className="flex items-start gap-2.5 font-medium">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500 dark:text-amber-300" aria-hidden />
            {f.scenario}
          </span>
          <ArrowRight className="hidden size-4 text-muted-foreground md:block" aria-hidden />
          <span className="flex items-start gap-2.5 text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
            {f.handling}
          </span>
        </li>
      ))}
    </ul>
  );
}

function PlanView({ study }: { study: DesignStudy }) {
  return (
    <div className="space-y-6">
      <ol className="grid gap-3 md:grid-cols-5">
        {study.waves.map((w, i) => (
          <motion.li
            key={w.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="rounded-xl border border-border bg-elevated/30 p-4"
          >
            <p className="font-mono text-[11px] text-primary">Wave {i + 1}</p>
            <p className="mt-1 text-sm font-semibold">{w.title}</p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {w.tasks.map((t) => (
                <li key={t}>· {t}</li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Test gates</h4>
        <ul className="mt-2 grid gap-2 md:grid-cols-2">
          {study.tests.map((t) => (
            <li key={t} className="flex gap-2.5 rounded-lg border border-border px-3 py-2.5 text-sm">
              <FlaskConical className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One study                                                           */
/* ------------------------------------------------------------------ */

function StudyView({ study }: { study: DesignStudy }) {
  const [tab, setTab] = useState<TabId>("architecture");

  return (
    <Card className="p-5 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h3 className="text-xl font-semibold sm:text-2xl">{study.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{study.tagline}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-600 dark:text-amber-300">
          Design study · planned, not built
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {study.scale.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-elevated/40 px-4 py-3">
            <p className="text-lg font-semibold text-success sm:text-xl">{s.value}</p>
            <p className="text-[11px] leading-snug text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Step tabs */}
      <div role="tablist" aria-label="Study sections" className="mt-6 flex gap-1 overflow-x-auto border-b border-border">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`${study.id}-tab-${id}`}
            role="tab"
            type="button"
            aria-selected={tab === id}
            aria-controls={`${study.id}-panel`}
            onClick={() => setTab(id)}
            className={cn(
              "relative inline-flex shrink-0 items-center gap-1.5 px-3 pb-3 pt-1 text-sm transition-colors",
              tab === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="size-3.5" aria-hidden />
            {label}
            {tab === id ? (
              <motion.span layoutId={`${study.id}-tab-underline`} className="aurora-gradient absolute inset-x-2 -bottom-px h-0.5 rounded-full" />
            ) : null}
          </button>
        ))}
      </div>

      <div id={`${study.id}-panel`} role="tabpanel" aria-labelledby={`${study.id}-tab-${tab}`} className="pt-6">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {tab === "architecture" && <ArchitectureView study={study} />}
          {tab === "prd" && <PrdView study={study} />}
          {tab === "screens" && <ScreensView study={study} />}
          {tab === "decisions" && <DecisionsView study={study} />}
          {tab === "failures" && <FailuresView study={study} />}
          {tab === "plan" && <PlanView study={study} />}
        </motion.div>
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function DesignStudies() {
  const [active, setActive] = useState(designStudies[0].id);
  const study = designStudies.find((s) => s.id === active) ?? designStudies[0];

  return (
    <section id="studies" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Design studies"
        title="Four hard systems, planned end to end"
        description="Advanced system-design exercises, planned with the same process I use at work: PRD, screens, architecture, trade-offs, failure modes, phased plan and tests. Pick one and trace a request through it."
      />

      <Reveal>
        <div role="tablist" aria-label="Choose a design study" className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {designStudies.map((s) => {
            const Icon = studyIcons[s.icon];
            const on = s.id === active;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(s.id)}
                className={cn(
                  "spotlight relative flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors",
                  on ? "border-primary/50 bg-primary/10" : "border-border bg-card hover:border-primary/30"
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                    on ? "aurora-gradient text-white" : "bg-elevated text-primary"
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="text-sm font-semibold leading-tight">{s.short}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Enter-only animation: swapping without an exit phase avoids the
          page briefly shrinking (and the scroll jumping) between studies. */}
      <motion.div
        key={study.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <StudyView study={study} />
      </motion.div>
    </section>
  );
}
