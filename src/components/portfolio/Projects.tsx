import { ArrowUpRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio-data";

import { Reveal, Section, TechBadge } from "./shared";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="05 — Projects"
      title="Projects"
      description="Practical work spanning machine learning, web development, data analytics and cloud architecture."
    >
      <div className="grid gap-7 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={0.08 * (i % 2)}>
            <article className="glass-card glow-hover group flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-card via-card/10 to-transparent"
                />
                <span className="font-display absolute top-4 left-4 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                  {project.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <TechBadge key={t}>{t}</TechBadge>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {project.links.length > 0 ? (
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {project.links.map((link, li) => (
                      <Button
                        key={link.url}
                        asChild
                        variant={li === 0 ? "hero" : "glass"}
                        size="pill"
                      >
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.label}
                          <ArrowUpRight />
                        </a>
                      </Button>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
