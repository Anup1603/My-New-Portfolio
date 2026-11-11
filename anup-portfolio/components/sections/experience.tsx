"use client";

import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, MapPin } from "lucide-react";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatCounter } from "@/components/stat-counter";

export function ExperienceSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="experience" className="border-y border-border bg-card/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Products shipped, measured"
          description="From PRD to launch, with a small team and AI coding agents. These are the numbers from production."
        />

        {experience.map((job) => (
          <Reveal key={job.company}>
            <Card className="p-6 hover:border-primary/30 sm:p-10">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="aurora-gradient flex size-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white">
                    {job.company[0]}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary"
                        >
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}{" "}
                      — {job.roles[0].title}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="size-3.5" aria-hidden />
                      {job.location}
                    </p>
                  </div>
                </div>
                <Badge variant={job.current ? "success" : "default"} size="md">
                  {job.period}
                </Badge>
              </div>

              {/* Role progression */}
              {job.roles.length > 1 ? (
                <ol className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  {[...job.roles].reverse().map((role, i) => (
                    <Fragment key={role.title}>
                      {i > 0 ? (
                        <ArrowRight className="size-3.5 text-primary" aria-hidden />
                      ) : null}
                      <li className="rounded-full border border-border bg-elevated/60 px-3 py-1">
                        <span className="font-medium text-foreground">{role.title}</span>{" "}
                        · {role.period}
                      </li>
                    </Fragment>
                  ))}
                </ol>
              ) : null}

              <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
                {job.summary}
              </p>

              {/* Impact metrics — visualized, not buried in bullets */}
              <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-elevated/50 p-6 sm:grid-cols-3 lg:grid-cols-5">
                {job.metrics.map((metric) => (
                  <StatCounter
                    key={metric.label}
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                    label={metric.label}
                    decimals={metric.decimals}
                    valueClassName="text-xl sm:text-2xl"
                  />
                ))}
              </div>

              {/* Expandable detail, grouped by product */}
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground"
              >
                {expanded ? "Hide product details" : "View what I built, product by product"}
                <ChevronDown
                  className={cn(
                    "size-4 transition-transform duration-300",
                    expanded && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 grid gap-8 border-t border-border pt-6 lg:grid-cols-2">
                      {job.projects.map((project) => (
                        <div key={project.name}>
                          <h4 className="font-semibold">
                            {project.name}
                            <span className="font-normal text-muted-foreground">
                              {" "}
                              — {project.tagline}
                            </span>
                          </h4>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <Badge key={tech}>{tech}</Badge>
                            ))}
                          </div>
                          <ul className="mt-4 space-y-3">
                            {project.bullets.map((bullet) => (
                              <li
                                key={bullet.slice(0, 40)}
                                className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                              >
                                <CheckCircle2
                                  className="mt-0.5 size-4 shrink-0 text-success"
                                  aria-hidden
                                />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
