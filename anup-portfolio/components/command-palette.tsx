"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Copy,
  FileText,
  FolderKanban,
  Home,
  Mail,
  MoonStar,
  Newspaper,
  Search,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export interface PalettePost {
  slug: string;
  title: string;
  category: string;
}

interface Command {
  id: string;
  group: "Navigate" | "Projects" | "Articles" | "Actions";
  label: string;
  hint?: string;
  icon: LucideIcon | IconType;
  run: () => void;
}

/** Fired by the navbar button; Ctrl/⌘ + K opens the palette from anywhere. */
export const OPEN_PALETTE_EVENT = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}

export function CommandPalette({ posts }: { posts: PalettePost[] }) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    setCopied(false);
    setOpen(true);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else show();
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, show);
    };
  }, [open, show, close]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      setOpen(false);
      router.push(href);
    };
    const external = (href: string) => () => {
      setOpen(false);
      window.open(href, "_blank", "noopener,noreferrer");
    };
    return [
      { id: "home", group: "Navigate", label: "Home", icon: Home, run: go("/") },
      { id: "process", group: "Navigate", label: "How I ship", hint: "PRD → Launch", icon: Workflow, run: go("/#process") },
      { id: "experience", group: "Navigate", label: "Experience", icon: Briefcase, run: go("/#experience") },
      { id: "studies", group: "Navigate", label: "Design studies", hint: "payments · AI agents · CRDT · ticketing", icon: Workflow, run: go("/#studies") },
      { id: "projects", group: "Navigate", label: "All projects", icon: FolderKanban, run: go("/projects") },
      { id: "blog", group: "Navigate", label: "Blog", icon: Newspaper, run: go("/blog") },
      { id: "contact", group: "Navigate", label: "Contact", icon: Mail, run: go("/contact") },
      ...projects.map<Command>((p) => ({
        id: `project-${p.slug}`,
        group: "Projects",
        label: p.title,
        hint: p.stack.slice(0, 3).join(" · "),
        icon: FolderKanban,
        run: go("/projects"),
      })),
      ...posts.map<Command>((p) => ({
        id: `post-${p.slug}`,
        group: "Articles",
        label: p.title,
        hint: p.category,
        icon: FileText,
        run: go(`/blog/${p.slug}`),
      })),
      { id: "resume", group: "Actions", label: "Open resume", icon: FileText, run: external(site.resumeUrl) },
      {
        id: "email",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(site.email).then(() => setCopied(true));
        },
      },
      { id: "linkedin", group: "Actions", label: "LinkedIn", icon: FaLinkedin, run: external(site.social.linkedin) },
      { id: "github", group: "Actions", label: "GitHub", icon: SiGithub, run: external(site.social.github) },
      {
        id: "theme",
        group: "Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`,
        icon: MoonStar,
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          setOpen(false);
        },
      },
    ];
  }, [posts, router, resolvedTheme, setTheme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return commands.filter((c) =>
        `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q)
      );
    }
    // No query: show everything except the article list beyond the 3 newest.
    let articles = 0;
    return commands.filter((c) => c.group !== "Articles" || ++articles <= 3);
  }, [commands, query]);

  const safeActive = Math.min(active, Math.max(results.length - 1, 0));

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${safeActive}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [safeActive]);

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((safeActive + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((safeActive - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[safeActive]?.run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  }

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-90 flex items-start justify-center bg-black/50 p-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={close}
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="size-4 text-muted-foreground" aria-hidden />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Search pages, projects, articles…"
                aria-label="Search commands"
                aria-controls="command-results"
                aria-activedescendant={results[safeActive] ? `cmd-${results[safeActive].id}` : undefined}
                // Inline: the global :focus-visible ring is unlayered CSS and
                // would beat a utility class. The open dialog is focus enough.
                style={{ outline: "none" }}
                className="h-14 flex-1 bg-transparent text-sm placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                Esc
              </kbd>
            </div>

            <ul ref={listRef} id="command-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <li className="px-3 py-8 text-center text-sm text-muted-foreground">No results for “{query}”</li>
              ) : (
                results.map((cmd, i) => {
                  const header = cmd.group !== lastGroup ? cmd.group : null;
                  lastGroup = cmd.group;
                  const Icon = cmd.icon;
                  const selected = i === safeActive;
                  return (
                    <li key={cmd.id} role="presentation">
                      {header ? (
                        <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                          {header}
                        </p>
                      ) : null}
                      <div
                        id={`cmd-${cmd.id}`}
                        role="option"
                        aria-selected={selected}
                        data-index={i}
                        onMouseMove={() => setActive(i)}
                        onClick={() => cmd.run()}
                        className={cn(
                          "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm",
                          selected ? "bg-elevated text-foreground" : "text-muted-foreground"
                        )}
                      >
                        <Icon className={cn("size-4 shrink-0", selected && "text-primary")} aria-hidden />
                        <span className="min-w-0 flex-1 truncate">
                          {cmd.id === "email" && copied ? "Copied!" : cmd.label}
                        </span>
                        {cmd.hint ? (
                          <span className="hidden shrink-0 truncate text-xs text-muted-foreground sm:block sm:max-w-40">
                            {cmd.hint}
                          </span>
                        ) : null}
                        {selected ? <ArrowRight className="size-3.5 shrink-0 text-primary" aria-hidden /> : null}
                      </div>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 text-[11px] text-muted-foreground">
              <span><kbd className="font-mono">↑↓</kbd> navigate</span>
              <span><kbd className="font-mono">↵</kbd> open</span>
              <span className="ml-auto"><kbd className="font-mono">Ctrl/⌘ K</kbd> toggle</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
