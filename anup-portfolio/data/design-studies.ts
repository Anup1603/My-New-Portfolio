/**
 * Design studies: advanced systems planned end to end with the same delivery
 * process as data/process.ts. These are design exercises (planned, not
 * built) and are labelled that way on the page.
 *
 * Architecture diagrams use a 960 × 560 coordinate space; x/y are node
 * centres. Keep labels short (≤ 22 chars) so they fit inside a node.
 */

export type NodeKind = "client" | "edge" | "service" | "data" | "async" | "external" | "ai";

export interface ArchNode {
  id: string;
  label: string;
  tech: string;
  kind: NodeKind;
  x: number;
  y: number;
  desc: string;
}

export interface ArchEdge {
  from: string;
  to: string;
}

export interface FlowStep {
  node: string;
  caption: string;
}

export interface Flow {
  id: string;
  name: string;
  steps: FlowStep[];
}

export interface Decision {
  question: string;
  choice: string;
  why: string;
  tradeoff: string;
}

export interface FailureMode {
  scenario: string;
  handling: string;
}

export interface DesignStudy {
  id: string;
  title: string;
  short: string;
  icon: "payments" | "agents" | "editor" | "tickets";
  tagline: string;
  scale: { value: string; label: string }[];
  prd: {
    problem: string;
    users: { role: string; needs: string }[];
    goals: string[];
    nonGoals: string[];
  };
  screens: { role: string; items: string[] }[];
  architecture: { nodes: ArchNode[]; edges: ArchEdge[]; flows: Flow[] };
  decisions: Decision[];
  failures: FailureMode[];
  waves: { title: string; tasks: string[] }[];
  tests: string[];
}

export const designStudies: DesignStudy[] = [
  /* ------------------------------------------------------------------ */
  /* 1. UPI-style payment switch & ledger                                */
  /* ------------------------------------------------------------------ */
  {
    id: "payments",
    title: "UPI-style payment switch & ledger",
    short: "Payment switch",
    icon: "payments",
    tagline: "Real-time bank-to-bank payments where not a single rupee can be lost, even when banks time out.",
    scale: [
      { value: "10k TPS", label: "peak payments" },
      { value: "< 2s", label: "p99 end to end" },
      { value: "₹0", label: "unaccounted money" },
      { value: "99.99%", label: "availability" },
    ],
    prd: {
      problem:
        "Payment apps need to move money between banks in real time. Banks are slow, time out, and sometimes answer twice. The switch must still guarantee that every rupee is accounted for and that no payment ever happens twice.",
      users: [
        { role: "Payer (via a payment app)", needs: "Pay in seconds and always know the final status" },
        { role: "Merchant", needs: "Accept QR payments and get settled on time" },
        { role: "Partner banks", needs: "A reliable, signed, auditable message flow" },
        { role: "Ops & reconciliation", needs: "Find and fix every mismatch with the banks" },
        { role: "Risk analyst", needs: "Stop fraud without blocking good payments" },
      ],
      goals: [
        "Ledger always balances: total debits = total credits, for every payment",
        "A retried request never debits twice (idempotency)",
        "Every “unknown” payment is resolved to success or reversal within minutes",
        "Fraud decision in under 50 ms per payment",
      ],
      nonGoals: ["Card payments", "Cross-border payments", "Lending or credit lines"],
    },
    screens: [
      { role: "Payer", items: ["Pay / scan QR", "Enter PIN", "Payment status", "Receipt", "Raise dispute"] },
      { role: "Merchant", items: ["QR & collect requests", "Settlement dashboard", "Refunds"] },
      { role: "Ops", items: ["Reconciliation console", "Mismatch queue", "Bank health"] },
      { role: "Risk", items: ["Fraud rules", "Review queue", "Case history"] },
    ],
    architecture: {
      nodes: [
        { id: "fraud", label: "Fraud scoring", tech: "Rules + ML · < 50 ms", kind: "ai", x: 290, y: 70, desc: "Scores each payment using rules and an ML model within a strict time budget. Can allow, block, or ask for extra verification. Low-value payments fail open if it is slow; high-value ones fail closed." },
        { id: "idem", label: "Idempotency store", tech: "Redis · TTL 24h", kind: "data", x: 480, y: 70, desc: "Remembers every request's idempotency key and its result. A retried request gets the original answer back instead of creating a second payment." },
        { id: "banks", label: "Partner banks", tech: "External", kind: "external", x: 860, y: 60, desc: "The payer's and payee's banks. They are slow, can time out, and send daily settlement files that are used for reconciliation." },
        { id: "client", label: "Payment apps", tech: "Android / iOS", kind: "client", x: 100, y: 280, desc: "Apps where users start payments. Every request carries a unique idempotency key and is signed by the app." },
        { id: "gateway", label: "API gateway", tech: "mTLS · rate limits", kind: "edge", x: 290, y: 280, desc: "Verifies the app's identity and request signature, applies per-app rate limits, and rejects malformed requests before they reach the core." },
        { id: "payment", label: "Payment orchestrator", tech: "State machine", kind: "service", x: 480, y: 280, desc: "Drives each payment through explicit states: INITIATED → DEBIT_PENDING → DEBITED → CREDIT_PENDING → SUCCESS, or → REVERSED. A timeout moves a payment to UNKNOWN, never to FAILED." },
        { id: "ledger", label: "Ledger service", tech: "Double-entry", kind: "service", x: 670, y: 280, desc: "Records money movement as balanced, append-only entries. Balances are derived from entries, so they can always be rebuilt and audited. Every payment's entries must sum to zero." },
        { id: "bankAdapter", label: "Bank connectors", tech: "Per-bank adapters", kind: "service", x: 860, y: 170, desc: "One adapter per bank, with its own timeouts, retries and circuit breaker. A slow bank can't take the whole switch down." },
        { id: "recon", label: "Reconciliation", tech: "Scheduled jobs", kind: "async", x: 860, y: 390, desc: "Resolves UNKNOWN payments via bank status checks, and matches bank settlement files against the ledger line by line. Any mismatch goes to the ops queue." },
        { id: "notify", label: "Notifications", tech: "Push / SMS", kind: "async", x: 290, y: 470, desc: "Tells payer and payee the final status. Driven by ledger events, so a notification is never sent for money that didn't move." },
        { id: "outbox", label: "Outbox → Kafka", tech: "Event relay", kind: "async", x: 480, y: 470, desc: "Ledger changes and their events are written in the same database transaction (outbox pattern), then relayed to Kafka. No event is lost and none is invented." },
        { id: "db", label: "Ledger database", tech: "Postgres · partitioned", kind: "data", x: 670, y: 470, desc: "Append-only ledger tables partitioned by day, with synchronous replicas. Entries are never updated or deleted, only reversed by new entries." },
      ],
      edges: [
        { from: "client", to: "gateway" },
        { from: "gateway", to: "payment" },
        { from: "payment", to: "idem" },
        { from: "payment", to: "fraud" },
        { from: "payment", to: "ledger" },
        { from: "ledger", to: "db" },
        { from: "db", to: "outbox" },
        { from: "outbox", to: "notify" },
        { from: "notify", to: "client" },
        { from: "payment", to: "bankAdapter" },
        { from: "bankAdapter", to: "banks" },
        { from: "recon", to: "bankAdapter" },
        { from: "recon", to: "db" },
      ],
      flows: [
        {
          id: "happy",
          name: "Successful payment",
          steps: [
            { node: "client", caption: "Payer taps Pay. The app sends the request with a unique idempotency key." },
            { node: "gateway", caption: "Gateway checks the app's certificate and signature, then applies rate limits." },
            { node: "payment", caption: "Orchestrator creates the payment in state INITIATED." },
            { node: "idem", caption: "Seen this key before? Return the original result. Otherwise, continue." },
            { node: "payment", caption: "Key is new, so the payment continues." },
            { node: "fraud", caption: "Fraud scoring answers in under 50 ms: allow." },
            { node: "payment", caption: "Move to DEBIT_PENDING." },
            { node: "bankAdapter", caption: "Debit request goes to the payer's bank, with a timeout and circuit breaker." },
            { node: "banks", caption: "Payer's bank confirms the debit." },
            { node: "bankAdapter", caption: "Credit request goes to the payee's bank, which confirms." },
            { node: "payment", caption: "Both legs confirmed: the payment is SUCCESS." },
            { node: "ledger", caption: "Ledger posts balanced entries: payer → payee. They sum to zero." },
            { node: "db", caption: "Entries and an outbox event are committed in one transaction." },
            { node: "outbox", caption: "The event is relayed to Kafka exactly as committed." },
            { node: "notify", caption: "Payer and payee are notified." },
            { node: "client", caption: "The app shows the final status and receipt." },
          ],
        },
        {
          id: "timeout",
          name: "Bank times out",
          steps: [
            { node: "payment", caption: "Debit was sent to the payer's bank…" },
            { node: "bankAdapter", caption: "…but the bank doesn't answer before the timeout." },
            { node: "payment", caption: "Payment moves to UNKNOWN. It is never assumed to have failed: the money may have moved." },
            { node: "recon", caption: "Reconciliation picks up UNKNOWN payments within minutes." },
            { node: "bankAdapter", caption: "It asks the bank for the real status of that exact transaction." },
            { node: "banks", caption: "Bank: “debit happened”, or “no debit”." },
            { node: "recon", caption: "If debited, the payment is completed; if not, it is closed as failed." },
            { node: "db", caption: "Ledger entries (completion or reversal) are committed. Books still balance." },
            { node: "notify", caption: "The payer gets the definite answer. No money lost, none created." },
          ],
        },
      ],
    },
    decisions: [
      {
        question: "Store balances, or a double-entry ledger?",
        choice: "Append-only double-entry ledger; balances are derived",
        why: "Every rupee has a source and a destination, history is never overwritten, and balances can always be rebuilt and audited.",
        tradeoff: "More rows and more complex reads, so frequently used balances are cached and checked against the ledger.",
      },
      {
        question: "What happens when a bank times out?",
        choice: "Move to UNKNOWN and resolve by status check, never assume failure",
        why: "A timeout means “we don't know”. Assuming failure and retrying is how people get charged twice.",
        tradeoff: "Some users wait a few minutes for a final status, which needs clear UX.",
      },
      {
        question: "How do we publish events reliably?",
        choice: "Transactional outbox, not dual writes",
        why: "Writing to the database and Kafka separately can lose or invent events on a crash. The outbox commits both in one transaction.",
        tradeoff: "A relay adds a little latency to events.",
      },
      {
        question: "Fraud check: in the payment path or after it?",
        choice: "Inline, with a 50 ms budget and an amount-based fallback",
        why: "Fraud must be stopped before money moves. A strict budget keeps payments fast.",
        tradeoff: "Model complexity is capped by latency; heavier models run asynchronously for review.",
      },
      {
        question: "How do we stop duplicate payments?",
        choice: "Client-generated idempotency keys stored with the result",
        why: "Networks retry. The same key always returns the same outcome.",
        tradeoff: "Key storage with a TTL, plus clear rules for the key's lifetime.",
      },
    ],
    failures: [
      { scenario: "Bank debits the payer, then times out", handling: "Payment goes UNKNOWN → status check → completed or reversed. Never silently dropped." },
      { scenario: "App retries the same payment 3 times", handling: "Idempotency key returns the first result; exactly one debit." },
      { scenario: "Kafka is down for 10 minutes", handling: "Events wait safely in the outbox and are relayed when it recovers." },
      { scenario: "Database primary fails", handling: "Synchronous replica promoted; committed entries are never lost." },
      { scenario: "Fraud service is slow", handling: "Low-value payments fail open, high-value fail closed, within the 50 ms budget." },
      { scenario: "Bank settlement file disagrees with the ledger", handling: "Reconciliation flags the exact entries for the ops queue, with evidence." },
    ],
    waves: [
      { title: "Ledger core", tasks: ["Double-entry model + invariants", "Property tests: entries always sum to zero", "Append-only enforcement"] },
      { title: "Payment flow", tasks: ["Orchestrator state machine", "One bank sandbox connector", "Idempotency keys"] },
      { title: "Safety", tasks: ["Fraud scoring with time budget", "Outbox + Kafka relay", "Circuit breakers per bank"] },
      { title: "Operations", tasks: ["Reconciliation jobs + ops console", "Load test at 2× peak", "Chaos tests on bank timeouts"] },
      { title: "Launch", tasks: ["Shadow traffic", "Canary to 1% → 10% → 100%", "Runbooks + on-call"] },
    ],
    tests: [
      "Property test: any random sequence of payments keeps the ledger balanced",
      "Same request sent 100 times concurrently → exactly one debit",
      "Kill the bank connector mid-payment → no money lost after reconciliation",
      "20k TPS load test holds p99 under 2 s",
      "Injected settlement mismatch is detected and queued",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 2. Multi-agent AI platform                                          */
  /* ------------------------------------------------------------------ */
  {
    id: "agents",
    title: "Multi-agent AI platform",
    short: "Multi-agent AI",
    icon: "agents",
    tagline: "AI agents that plan, write code and use tools safely, with hard budgets, sandboxes and human approval.",
    scale: [
      { value: "1,000", label: "concurrent agent runs" },
      { value: "100%", label: "risky actions approved by a human" },
      { value: "$ cap", label: "per run and per team" },
      { value: "0", label: "secrets inside sandboxes" },
    ],
    prd: {
      problem:
        "Teams want AI agents that can complete multi-step tasks: research, write and run code, call internal tools. Without guardrails, agents loop forever, burn money, take unsafe actions, and leave no trail of why they did anything.",
      users: [
        { role: "Developers", needs: "Define agents and tools with clear schemas" },
        { role: "End users", needs: "Submit a task and get a trustworthy result" },
        { role: "Reviewers", needs: "Approve or reject risky actions quickly" },
        { role: "Platform admins", needs: "Set budgets, policies and model choices" },
      ],
      goals: [
        "Every run is traceable step by step: prompts, tool calls, costs",
        "No side-effecting action (email, deploy, payment) without approval",
        "A crashed run resumes from its last step, not from scratch",
        "Prompt or model changes must pass an evaluation suite before release",
      ],
      nonGoals: ["Training our own models", "Fully autonomous production deploys"],
    },
    screens: [
      { role: "End user", items: ["Task console", "Live run timeline", "Result & sources"] },
      { role: "Reviewer", items: ["Approval inbox", "Action diff preview", "Audit log"] },
      { role: "Developer", items: ["Agent builder", "Tool registry", "Trace viewer"] },
      { role: "Admin", items: ["Budgets & policies", "Model routing", "Eval dashboard"] },
    ],
    architecture: {
      nodes: [
        { id: "store", label: "Run store", tech: "Postgres + object storage", kind: "data", x: 290, y: 70, desc: "Durable record of every run: plan, steps, inputs, outputs and artifacts. Lets a crashed run resume and lets anyone replay what happened." },
        { id: "llm", label: "Model router", tech: "Multi-provider · cache", kind: "ai", x: 670, y: 70, desc: "Picks a model per step by task type, cost and latency budget. Caches repeated prompts, falls back to another provider on outage, and counts every token against the run's budget." },
        { id: "memory", label: "Memory / vector DB", tech: "RAG retrieval", kind: "data", x: 860, y: 70, desc: "Stores documents and past results as embeddings. Agents retrieve only the context they need instead of stuffing everything into the prompt." },
        { id: "client", label: "Apps & API clients", tech: "Web · SDK", kind: "client", x: 100, y: 280, desc: "Where users submit tasks and watch runs live. Results come back with sources and the full trace." },
        { id: "gateway", label: "API + auth", tech: "SSO · quotas", kind: "edge", x: 290, y: 280, desc: "Authenticates users, checks team quotas and budgets before a run starts, and streams progress back to the client." },
        { id: "orchestrator", label: "Orchestrator", tech: "Durable workflow", kind: "service", x: 480, y: 280, desc: "Turns a task into a plan of steps and assigns them to agents. Every step is persisted, so a crash or deploy resumes the run instead of restarting it. Enforces step and budget limits." },
        { id: "agents", label: "Agent workers", tech: "Planner · coder · reviewer", kind: "ai", x: 670, y: 280, desc: "Specialised agents: a planner breaks work down, a coder writes and runs code, a reviewer checks results against the task. Each is stateless; state lives in the run store." },
        { id: "tools", label: "Tool gateway", tech: "Policy enforcement", kind: "edge", x: 860, y: 280, desc: "The single door to the outside world. Validates tool calls against schemas and an allow-list, treats tool output as untrusted data, and routes risky actions to human approval." },
        { id: "trace", label: "Tracing & evals", tech: "Spans · scorers", kind: "async", x: 290, y: 470, desc: "Records every prompt, tool call, token count and cost as a trace. Automated scorers grade results, and a golden-task eval suite gates every prompt or model change." },
        { id: "queue", label: "Task queue", tech: "Priority + backpressure", kind: "async", x: 480, y: 470, desc: "Buffers steps for agent workers with priorities and backpressure, so a burst of tasks degrades gracefully instead of overwhelming model providers." },
        { id: "approval", label: "Human approval", tech: "Inbox · timeouts", kind: "service", x: 670, y: 470, desc: "Risky actions (send email, change data, deploy) wait here with a preview of exactly what will happen. Rejected or expired requests never execute." },
        { id: "sandbox", label: "Code sandbox", tech: "microVM · no network", kind: "service", x: 860, y: 470, desc: "Runs agent-written code in an isolated micro-VM with no network and no secrets by default, plus CPU, memory and time limits. Destroyed after each step." },
      ],
      edges: [
        { from: "client", to: "gateway" },
        { from: "gateway", to: "orchestrator" },
        { from: "orchestrator", to: "store" },
        { from: "orchestrator", to: "queue" },
        { from: "queue", to: "agents" },
        { from: "orchestrator", to: "agents" },
        { from: "agents", to: "llm" },
        { from: "agents", to: "memory" },
        { from: "agents", to: "tools" },
        { from: "tools", to: "sandbox" },
        { from: "tools", to: "approval" },
        { from: "agents", to: "trace" },
      ],
      flows: [
        {
          id: "run",
          name: "Run a task",
          steps: [
            { node: "client", caption: "User submits: “Analyse last quarter's churn and draft a summary.”" },
            { node: "gateway", caption: "Authenticated; the team's budget and quota are checked before anything runs." },
            { node: "orchestrator", caption: "Orchestrator creates a plan of steps with step and cost limits." },
            { node: "store", caption: "The plan is persisted, so a crash can resume from here." },
            { node: "queue", caption: "Steps are queued with priority and backpressure." },
            { node: "agents", caption: "The planner agent picks up the first step." },
            { node: "memory", caption: "Relevant documents are retrieved, not the whole knowledge base." },
            { node: "llm", caption: "Model router picks a model within the run's budget." },
            { node: "agents", caption: "The coder agent writes an analysis script." },
            { node: "tools", caption: "Tool gateway validates the call against its schema and policy." },
            { node: "sandbox", caption: "Code runs in an isolated micro-VM with no network or secrets." },
            { node: "agents", caption: "The reviewer agent checks the result against the original task." },
            { node: "trace", caption: "Every step, token and cost is traced and scored." },
            { node: "orchestrator", caption: "Run complete; the result is returned with sources and trace." },
            { node: "client", caption: "The user sees the summary, the evidence, and exactly what the agents did." },
          ],
        },
        {
          id: "approval",
          name: "Risky action needs approval",
          steps: [
            { node: "agents", caption: "An agent decides to email the summary to 40 customers." },
            { node: "tools", caption: "Tool gateway classifies “send email” as a side-effecting action." },
            { node: "approval", caption: "The action pauses in the approval inbox with a full preview." },
            { node: "tools", caption: "A reviewer approves, so only that exact action executes." },
            { node: "trace", caption: "Who approved what, and when, is written to the audit log." },
          ],
        },
      ],
    },
    decisions: [
      {
        question: "Simple agent loop, or a durable workflow engine?",
        choice: "Durable workflow: every step persisted and resumable",
        why: "Agent runs last minutes to hours. A deploy or crash shouldn't throw away work or repeat side effects.",
        tradeoff: "More infrastructure and a stricter programming model for steps.",
      },
      {
        question: "Where are safety rules enforced?",
        choice: "One tool gateway, the only path to side effects",
        why: "One enforcement point is auditable. Rules scattered across agents always leak.",
        tradeoff: "Every new tool must be registered with a schema and policy first.",
      },
      {
        question: "Containers or micro-VMs for agent code?",
        choice: "micro-VMs, no network and no secrets by default",
        why: "Agent-written code is untrusted code. VM-level isolation is a much stronger boundary than a shared kernel.",
        tradeoff: "Slower cold starts, offset by a warm pool.",
      },
      {
        question: "One model, or a model router?",
        choice: "Router per step, by task, cost and latency",
        why: "Cheap models handle simple steps, strong models handle hard ones, and outages fail over.",
        tradeoff: "Must evaluate behaviour across models, not just one.",
      },
      {
        question: "How do we know a prompt change didn't make things worse?",
        choice: "Golden-task eval suite in CI, gating releases",
        why: "LLM changes fail silently. Evals turn “seems fine” into a measured pass rate.",
        tradeoff: "The eval set needs constant curation to stay representative.",
      },
    ],
    failures: [
      { scenario: "Agent gets stuck in a loop", handling: "Step and token limits stop the run; the trace shows where it looped." },
      { scenario: "Prompt injection hidden in a web page", handling: "Tool output is treated as data, never instructions; side effects still need approval." },
      { scenario: "Model provider outage", handling: "Router fails over to a fallback model; the run continues." },
      { scenario: "Worker crashes mid-run", handling: "Durable workflow resumes from the last persisted step." },
      { scenario: "Sandbox code tries to call the internet", handling: "No network in the micro-VM; the attempt is logged." },
      { scenario: "A team's costs spike", handling: "Per-run and per-team budgets halt runs and alert admins." },
    ],
    waves: [
      { title: "Foundations", tasks: ["Orchestrator with durable steps", "Single agent + tracing", "Run store"] },
      { title: "Safe tools", tasks: ["Tool gateway + schemas", "micro-VM sandbox", "Allow-lists"] },
      { title: "Multi-agent", tasks: ["Planner / coder / reviewer roles", "Human approval inbox", "Memory + retrieval"] },
      { title: "Production", tasks: ["Model router + budgets", "Eval suite in CI", "Red-team prompt-injection set"] },
      { title: "Launch", tasks: ["Internal dogfooding", "Gated beta by team", "Cost dashboards + alerts"] },
    ],
    tests: [
      "Golden-task eval suite meets the target pass rate before every release",
      "Prompt-injection red-team set: zero unapproved side effects",
      "Kill a worker mid-run → run resumes with no repeated actions",
      "Budget cap reached → run stops cleanly with a clear reason",
      "Sandbox has no network access and no secrets (verified per build)",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 3. Real-time collaborative editor                                   */
  /* ------------------------------------------------------------------ */
  {
    id: "editor",
    title: "Real-time collaborative editor",
    short: "Collaborative editor",
    icon: "editor",
    tagline: "Many people editing one document at once, even offline, and everyone ends up with the same result.",
    scale: [
      { value: "Instant", label: "local typing, no waiting" },
      { value: "< 200 ms", label: "p95 remote sync" },
      { value: "50", label: "live editors per doc" },
      { value: "0", label: "lost edits after offline work" },
    ],
    prd: {
      problem:
        "Teams edit documents together in real time, on flaky networks and sometimes fully offline. Edits made at the same moment must merge automatically, without a central “lock”, and nobody may ever lose work.",
      users: [
        { role: "Editors", needs: "Type instantly and see others' changes live" },
        { role: "Commenters & viewers", needs: "Follow along and discuss without editing" },
        { role: "Workspace admins", needs: "Control who can see and edit what" },
      ],
      goals: [
        "Typing is applied locally first, so it feels instant on any network",
        "All editors converge to the same document, guaranteed",
        "Offline edits merge cleanly on reconnect, without lost work",
        "Full version history with restore",
      ],
      nonGoals: ["Real-time video or voice", "Spreadsheet formulas"],
    },
    screens: [
      { role: "Editor", items: ["Document editor", "Live cursors & presence", "Comments sidebar", "Offline / sync status"] },
      { role: "Viewer", items: ["Read-only view", "Comment threads"] },
      { role: "Owner", items: ["Share & permissions", "Version history", "Restore version"] },
    ],
    architecture: {
      nodes: [
        { id: "auth", label: "Permissions", tech: "Doc ACLs", kind: "service", x: 290, y: 70, desc: "Checks who may view or edit a document when they connect, and re-checks on every update, so a revoked user is cut off immediately." },
        { id: "presence", label: "Presence", tech: "Redis pub/sub", kind: "async", x: 480, y: 70, desc: "Shares live cursors and who's online. Deliberately ephemeral: never written to disk, cheap to lose." },
        { id: "client", label: "Editor client", tech: "CRDT engine", kind: "client", x: 100, y: 170, desc: "Applies every keystroke to its local CRDT copy immediately, then syncs small binary updates. CRDTs guarantee that all copies converge, whatever order updates arrive in." },
        { id: "search", label: "Search indexer", tech: "Async", kind: "async", x: 860, y: 170, desc: "Builds the search index from the update stream in the background, so search never slows down editing." },
        { id: "gateway", label: "WebSocket gateway", tech: "Sticky by doc ID", kind: "edge", x: 290, y: 280, desc: "Holds long-lived connections and routes all editors of the same document to the same session host using consistent hashing." },
        { id: "session", label: "Doc session service", tech: "In-memory doc", kind: "service", x: 480, y: 280, desc: "Keeps one live copy of each active document in memory, merges incoming updates, and broadcasts them to every connected editor." },
        { id: "updlog", label: "Update log", tech: "Append-only", kind: "data", x: 670, y: 280, desc: "Every update is appended before it is acknowledged. A crashed session host is rebuilt from the latest snapshot plus this log." },
        { id: "local", label: "Offline store", tech: "IndexedDB", kind: "data", x: 100, y: 390, desc: "Saves the document and unsent updates in the browser, so editing continues with no connection and nothing is lost on refresh." },
        { id: "store", label: "Doc store", tech: "Postgres + object storage", kind: "data", x: 860, y: 390, desc: "Stores compacted snapshots and document metadata. Loading a document reads a snapshot plus recent updates, not its entire history." },
        { id: "others", label: "Other editors", tech: "Live clients", kind: "client", x: 290, y: 470, desc: "Everyone else in the document. They receive each update within milliseconds and merge it into their own CRDT copy." },
        { id: "snapshot", label: "Snapshot worker", tech: "Compaction", kind: "async", x: 670, y: 470, desc: "Periodically compacts the update log into a snapshot and cleans up deleted-text markers (tombstones), keeping documents fast to load." },
      ],
      edges: [
        { from: "client", to: "gateway" },
        { from: "client", to: "local" },
        { from: "gateway", to: "auth" },
        { from: "gateway", to: "session" },
        { from: "session", to: "presence" },
        { from: "gateway", to: "others" },
        { from: "session", to: "updlog" },
        { from: "updlog", to: "snapshot" },
        { from: "snapshot", to: "store" },
        { from: "updlog", to: "search" },
        { from: "session", to: "store" },
      ],
      flows: [
        {
          id: "live",
          name: "Live edit",
          steps: [
            { node: "client", caption: "You type a word. It's applied to your local CRDT copy instantly, with no network wait." },
            { node: "local", caption: "The update is also saved offline, in case the tab closes." },
            { node: "client", caption: "A tiny binary update is sent over the WebSocket." },
            { node: "gateway", caption: "Gateway routes it to the one session host for this document." },
            { node: "auth", caption: "Permission re-checked: you can still edit." },
            { node: "session", caption: "Session merges the update into the live in-memory document." },
            { node: "updlog", caption: "Update appended to the log before it is acknowledged." },
            { node: "session", caption: "The update is broadcast to everyone connected." },
            { node: "gateway", caption: "Gateway fans the update out over open connections." },
            { node: "others", caption: "Other editors merge it. Everyone converges to the same text." },
            { node: "presence", caption: "Your cursor position is shared live, but never stored." },
          ],
        },
        {
          id: "offline",
          name: "Offline, then reconnect",
          steps: [
            { node: "local", caption: "On a train with no signal, you edit three pages. Updates queue in IndexedDB." },
            { node: "client", caption: "Signal returns; the client reconnects." },
            { node: "gateway", caption: "Connection routed to the document's session host." },
            { node: "session", caption: "Both sides exchange state vectors and send only the updates the other is missing." },
            { node: "updlog", caption: "Your offline updates are appended to the log." },
            { node: "others", caption: "Everyone receives the merged result. Nothing lost, no conflict dialog." },
          ],
        },
      ],
    },
    decisions: [
      {
        question: "Operational transform (OT) or CRDTs?",
        choice: "CRDTs",
        why: "CRDTs merge correctly in any order, which makes offline editing and peer sync natural. OT needs a central server to transform every operation.",
        tradeoff: "Higher memory use and deleted-text markers (tombstones) that need compaction.",
      },
      {
        question: "How do we keep one consistent live copy?",
        choice: "Route each document to one session host (consistent hashing)",
        why: "One in-memory copy per active document keeps merges simple and fast.",
        tradeoff: "Very popular documents need a read-only fan-out tier.",
      },
      {
        question: "How is a document stored?",
        choice: "Append-only update log plus periodic snapshots",
        why: "Fast recovery and full version history, without replaying years of edits on every open.",
        tradeoff: "A background compaction job to manage.",
      },
      {
        question: "Should presence be persisted?",
        choice: "No: ephemeral pub/sub only",
        why: "Cursor positions are worthless a second later; storing them wastes I/O.",
        tradeoff: "Presence briefly disappears after a session-host failover.",
      },
    ],
    failures: [
      { scenario: "Session host crashes", handling: "Reload from snapshot + update log; clients resend unacknowledged updates." },
      { scenario: "Two people edit the same sentence at once", handling: "CRDT merges both deterministically; every copy ends identical." },
      { scenario: "Hours of offline edits", handling: "State-vector sync sends only missing updates; merge is automatic." },
      { scenario: "Edit access revoked mid-session", handling: "Permission re-check on the next update rejects edits immediately." },
      { scenario: "Document grows huge over years", handling: "Snapshot compaction removes tombstones and keeps load times flat." },
      { scenario: "500 people open a viral doc", handling: "Viewers move to a read-only fan-out tier; editors keep the session host." },
    ],
    waves: [
      { title: "Local editor", tasks: ["CRDT document model", "Rich-text editor binding", "IndexedDB persistence"] },
      { title: "Live sync", tasks: ["WebSocket gateway", "Session service + update log", "Live cursors"] },
      { title: "Trust", tasks: ["Permissions on connect + update", "Version history & restore", "Offline reconnect"] },
      { title: "Scale", tasks: ["Consistent-hash routing", "Snapshot compaction", "Fan-out tier for viewers"] },
      { title: "Launch", tasks: ["Load test 50 editors/doc", "Chaos: kill session hosts", "Gradual rollout"] },
    ],
    tests: [
      "Convergence property test: random concurrent edits → identical documents",
      "24 hours of offline edits merge with zero lost characters",
      "Kill the session host mid-edit → no lost updates",
      "50 simultaneous editors keep p95 sync under 200 ms",
      "Revoked editor cannot change the document after revocation",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 4. Flash-sale event ticketing                                       */
  /* ------------------------------------------------------------------ */
  {
    id: "tickets",
    title: "Event ticketing for flash sales",
    short: "Flash-sale ticketing",
    icon: "tickets",
    tagline: "A million fans, fifty thousand seats, one minute: every seat sold exactly once, fairly, without falling over.",
    scale: [
      { value: "1M", label: "fans in the first minute" },
      { value: "50k", label: "seats" },
      { value: "0", label: "double-booked seats" },
      { value: "< 3s", label: "p95 checkout" },
    ],
    prd: {
      problem:
        "When a big concert goes on sale, a million people arrive in the same minute for fifty thousand seats. The system must stay up, treat fans fairly, stop bots, and sell every seat exactly once.",
      users: [
        { role: "Fans", needs: "A fair place in line and a checkout that doesn't crash" },
        { role: "Organisers", needs: "Live sales numbers and confidence nothing is oversold" },
        { role: "Venue & ops", needs: "Valid, hard-to-forge tickets at the gate" },
        { role: "Support", needs: "Refunds and transfers without breaking inventory" },
      ],
      goals: [
        "Zero double-booked seats, under any load",
        "Fair, first-come admission with an honest wait estimate",
        "Seats held during checkout are released automatically if abandoned",
        "Bots filtered at the edge, before they reach core systems",
      ],
      nonGoals: ["Secondary resale marketplace", "Dynamic pricing"],
    },
    screens: [
      { role: "Fan", items: ["Virtual waiting room", "Seat map (live)", "Checkout with hold timer", "Ticket wallet (QR)"] },
      { role: "Organiser", items: ["Live sales dashboard", "Admission rate control", "Event setup"] },
      { role: "Ops & support", items: ["Gate scanner", "Refunds & transfers", "Incident console"] },
    ],
    architecture: {
      nodes: [
        { id: "waiting", label: "Virtual waiting room", tech: "Signed queue tokens", kind: "edge", x: 290, y: 70, desc: "Gives each fan a signed place in line and admits people at the rate the core can safely handle. Protects everything behind it and keeps the order fair." },
        { id: "hold", label: "Hold expiry worker", tech: "TTL events", kind: "async", x: 860, y: 70, desc: "When a seat hold's timer runs out (e.g. 10 minutes), puts the seat back on sale and pushes the availability change to every seat map." },
        { id: "inventory", label: "Seat inventory", tech: "Redis · atomic holds", kind: "data", x: 670, y: 170, desc: "Holds each seat with a single atomic operation and a timer. Two fans can never hold the same seat, even if they click in the same millisecond." },
        { id: "client", label: "Fans (web / app)", tech: "Browser · mobile", kind: "client", x: 100, y: 280, desc: "A million fans arriving at once. The seat map is served from the CDN, and only availability changes are streamed live." },
        { id: "cdn", label: "CDN + edge", tech: "Cache · bot checks", kind: "edge", x: 290, y: 280, desc: "Serves event pages and seat maps from the edge, and challenges suspected bots before they consume any core capacity." },
        { id: "gateway", label: "API gateway", tech: "Token check · limits", kind: "edge", x: 480, y: 280, desc: "Accepts requests only with a valid admission token, and applies per-account limits so one user can't grab hundreds of seats." },
        { id: "order", label: "Order service", tech: "Idempotent by hold ID", kind: "service", x: 670, y: 350, desc: "Creates exactly one order per seat hold. Payment confirmations are idempotent, so a duplicate webhook can never create a second order." },
        { id: "payment", label: "Payment provider", tech: "External", kind: "external", x: 860, y: 350, desc: "Takes the payment and confirms via webhook. Webhooks can arrive late or twice; the order service handles both." },
        { id: "analytics", label: "Live sales dashboard", tech: "Streaming", kind: "async", x: 100, y: 470, desc: "Shows organisers sales, queue length and admission rate in real time, fed by order events." },
        { id: "db", label: "Orders database", tech: "Postgres", kind: "data", x: 480, y: 470, desc: "The source of truth for sold seats and orders. Redis holds are fast; confirmed sales are always written here." },
        { id: "bus", label: "Event bus", tech: "Kafka", kind: "async", x: 670, y: 470, desc: "Publishes order and seat events to the ticket issuer, the dashboard and email, without slowing checkout down." },
        { id: "ticket", label: "Ticket issuer", tech: "Signed QR codes", kind: "service", x: 860, y: 470, desc: "Issues cryptographically signed QR tickets that gate scanners can verify even offline, which makes forgery impractical." },
      ],
      edges: [
        { from: "client", to: "cdn" },
        { from: "cdn", to: "waiting" },
        { from: "waiting", to: "gateway" },
        { from: "gateway", to: "inventory" },
        { from: "gateway", to: "order" },
        { from: "inventory", to: "hold" },
        { from: "order", to: "inventory" },
        { from: "order", to: "payment" },
        { from: "order", to: "db" },
        { from: "order", to: "bus" },
        { from: "bus", to: "ticket" },
        { from: "db", to: "analytics" },
      ],
      flows: [
        {
          id: "buy",
          name: "Buy a ticket",
          steps: [
            { node: "client", caption: "Sale opens. A fan opens the event page with a million others." },
            { node: "cdn", caption: "The page and seat map come from the edge; bots get challenged here." },
            { node: "waiting", caption: "The fan gets a signed queue token: position 18,204, about 4 minutes." },
            { node: "gateway", caption: "Admitted. The gateway accepts requests carrying a valid token." },
            { node: "inventory", caption: "The fan picks seat C-14. An atomic hold locks it for 10 minutes." },
            { node: "order", caption: "An order is created, keyed by the hold ID." },
            { node: "payment", caption: "The fan pays with the payment provider." },
            { node: "order", caption: "Payment webhook arrives (even twice is safe); the order is confirmed once." },
            { node: "inventory", caption: "The hold becomes a sale; nobody else can ever take C-14." },
            { node: "db", caption: "The sale is committed to the source-of-truth database." },
            { node: "bus", caption: "An “order confirmed” event is published." },
            { node: "ticket", caption: "A signed QR ticket lands in the fan's wallet." },
          ],
        },
        {
          id: "abandon",
          name: "Abandoned checkout",
          steps: [
            { node: "inventory", caption: "Seat D-02 is held for a fan who then closes the tab." },
            { node: "hold", caption: "The 10-minute hold timer expires." },
            { node: "inventory", caption: "The seat is released back on sale, atomically." },
            { node: "cdn", caption: "An availability change is pushed; D-02 turns green on every seat map." },
            { node: "client", caption: "Another fan in line can now buy it." },
          ],
        },
      ],
    },
    decisions: [
      {
        question: "Autoscale for 1M users, or queue them?",
        choice: "Virtual waiting room with a controlled admission rate",
        why: "You can't autoscale a database instantly. Admitting at a safe rate protects the core and keeps the order fair.",
        tradeoff: "Fans wait, so the wait time must be honest and visible.",
      },
      {
        question: "How do we hold seats under extreme contention?",
        choice: "Atomic Redis holds with a timer; database as the source of truth",
        why: "Atomic in-memory operations handle huge contention in microseconds; database row locks would collapse.",
        tradeoff: "Holds and the database need reconciliation; confirmed sales always go to the database.",
      },
      {
        question: "Pay first, or hold first?",
        choice: "Hold first, then pay within a 10-minute timer",
        why: "Fans never pay for a seat that's already gone.",
        tradeoff: "Abandoned holds briefly block seats, so the timer must be tuned.",
      },
      {
        question: "How do we keep seat maps live for a million screens?",
        choice: "Static map from the CDN plus streamed availability changes",
        why: "Only changes are sent, not the whole map, which is orders of magnitude less traffic.",
        tradeoff: "Clients must handle missed updates by refreshing the full state.",
      },
      {
        question: "How do we stop bots?",
        choice: "Edge challenges, signed queue tokens and per-account limits",
        why: "Bots are filtered before they reach expensive systems, and tokens can't be shared or forged.",
        tradeoff: "A small amount of friction for real fans.",
      },
    ],
    failures: [
      { scenario: "10,000 fans click the same seat at once", handling: "One atomic hold succeeds; everyone else instantly sees it taken." },
      { scenario: "Payment succeeds but the confirmation is lost", handling: "Idempotent webhook retries plus reconciliation with the provider confirm the order once." },
      { scenario: "A Redis node fails mid-sale", handling: "Replica takes over; holds are rebuilt from the database for confirmed orders." },
      { scenario: "Bot farm floods the sale", handling: "Edge challenges and per-account limits stop it before the core." },
      { scenario: "Traffic exceeds the plan", handling: "The waiting room lowers the admission rate automatically; nothing falls over." },
      { scenario: "Fan abandons checkout", handling: "Hold timer releases the seat back to sale." },
    ],
    waves: [
      { title: "Inventory core", tasks: ["Seat model + atomic holds", "Hold expiry", "Concurrency tests"] },
      { title: "Checkout", tasks: ["Idempotent orders", "Payment + webhooks", "Signed QR tickets"] },
      { title: "Surge protection", tasks: ["Virtual waiting room", "Edge bot checks", "Per-account limits"] },
      { title: "Real time", tasks: ["Live availability streaming", "Organiser dashboard", "Admission rate control"] },
      { title: "Launch", tasks: ["Load test with 1M simulated fans", "Game-day rehearsal", "Runbooks for sale day"] },
    ],
    tests: [
      "10,000 parallel attempts on one seat → exactly one succeeds",
      "Load test: 1M queue joins in 60 s with the core stable",
      "Duplicate and delayed payment webhooks → exactly one order",
      "Expired hold returns the seat to sale within seconds",
      "Bot simulation is blocked at the edge without blocking real fans",
    ],
  },
];
