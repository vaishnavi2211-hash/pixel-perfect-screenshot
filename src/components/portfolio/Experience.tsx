import { BarChart3, Brain, CalendarDays, Cloud, Code2, Laptop } from "lucide-react";

import { internships } from "@/lib/portfolio-data";

import { Reveal, Section, TechBadge } from "./shared";

const icons = [Cloud, Brain, Code2, BarChart3] as const;

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="03 — Experience"
      title="Professional Experience"
      description="Four internships across cloud, machine learning, frontend development and data analytics."
    >
      <ol className="relative space-y-8 pl-12 sm:pl-16">
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-5 w-px bg-linear-to-b from-primary via-border to-transparent sm:left-6"
        />
        {internships.map((job, i) => {
          const Icon = icons[i] ?? Code2;
          return (
            <li key={`${job.company}-${job.role}`} className="relative">
              <div className="absolute top-6 -left-12 flex size-10 items-center justify-center rounded-full border border-primary/50 bg-background text-primary sm:-left-16 sm:size-12">
                <Icon className="size-5" />
              </div>
              <Reveal delay={0.05 * i}>
                <article className="glass-card glow-hover p-6 sm:p-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold text-foreground">{job.role}</h3>
                      <p className="mt-1 text-base text-primary">{job.company}</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2 text-xs text-muted-foreground sm:flex-col sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1">
                        <CalendarDays className="size-3.5 text-primary" />
                        {job.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1">
                        <Laptop className="size-3.5 text-primary" />
                        {job.mode}
                      </span>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="bg-gradient-primary mt-2 size-1.5 shrink-0 rounded-full" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <TechBadge key={t}>{t}</TechBadge>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
