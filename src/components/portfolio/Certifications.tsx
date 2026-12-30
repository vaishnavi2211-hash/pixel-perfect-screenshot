import { ArrowUpRight, Award, BadgeCheck, HeartHandshake, Mic } from "lucide-react";

import { Button } from "@/components/ui/button";
import { activities, certifications } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="06 — Certifications"
      title="Certifications"
      className="bg-surface/40"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={0.08 * i}>
            <article className="glass-card glow-hover relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
              <div
                aria-hidden
                className="bg-gradient-primary absolute -top-16 -right-16 size-40 rounded-full opacity-15 blur-2xl"
              />
              <div className="bg-gradient-primary flex size-14 items-center justify-center rounded-2xl text-primary-foreground shadow-lg">
                <Award className="size-7" />
              </div>
              <h3 className="mt-5 text-lg leading-snug font-semibold text-foreground">
                {cert.name}
              </h3>
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
                <BadgeCheck className="size-4 shrink-0 text-primary" />
                {cert.issuer}
              </p>
              {cert.code || cert.year ? (
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {cert.code ? (
                    <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-medium text-primary">
                      {cert.code}
                    </span>
                  ) : null}
                  {cert.year ? (
                    <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                      {cert.year}
                    </span>
                  ) : null}
                </div>
              ) : null}
              {cert.credentialUrl ? (
                <div className="mt-auto pt-6">
                  <Button asChild variant="glass" size="pill">
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                      View Credential
                      <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <p className="font-display text-xs font-medium tracking-[0.3em] text-primary uppercase">
          Beyond the classroom
        </p>
        <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
          Leadership & Activities
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {activities.map((activity, i) => {
          const Icon = i === 0 ? Mic : HeartHandshake;
          return (
            <Reveal key={activity.title} delay={0.08 * i}>
              <article className="glass-card glow-hover h-full p-6 sm:p-7">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{activity.title}</h3>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-muted-foreground">
                  {activity.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="bg-gradient-primary mt-2 size-1.5 shrink-0 rounded-full" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
