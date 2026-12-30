import { CalendarDays, GraduationCap, MapPin } from "lucide-react";

import { education } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

export function Education() {
  return (
    <Section id="education" eyebrow="02 — Education" title="Education" className="bg-surface/40">
      <div className="relative pl-12 sm:pl-16">
        <div
          aria-hidden
          className="absolute top-2 bottom-2 left-5 w-px bg-linear-to-b from-primary via-border to-transparent sm:left-6"
        />
        <div className="bg-gradient-primary absolute top-6 left-0 flex size-10 items-center justify-center rounded-full text-primary-foreground shadow-lg sm:size-12">
          <GraduationCap className="size-5 sm:size-6" />
        </div>

        <Reveal>
          <article className="glass-card glow-hover grid gap-6 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                {education.degree}
              </h3>
              <p className="mt-2 text-base text-primary">{education.institution}</p>
              <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-primary" />
                  {education.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="size-4 shrink-0 text-primary" />
                  {education.duration}
                </span>
              </div>
            </div>
            <div className="rounded-2xl border border-primary/40 bg-primary/10 px-7 py-5 text-center">
              <p className="text-xs font-medium tracking-[0.25em] text-muted-foreground uppercase">
                CGPA
              </p>
              <p className="font-display text-gradient mt-1 text-4xl font-bold">
                {education.cgpa}
                <span className="text-lg text-muted-foreground">{education.cgpaScale}</span>
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
