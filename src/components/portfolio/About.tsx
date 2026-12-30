import { about } from "@/lib/portfolio-data";

import { Counter, Reveal, Section } from "./shared";

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal className="space-y-4 text-base leading-relaxed text-muted-foreground">
          {about.paragraphs.map((p, i) => (
            <p key={p} className={i === 0 ? "text-lg text-foreground" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>

        <div className="grid grid-cols-2 gap-4 self-start">
          {about.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.08 * i}>
              <div className="glass-card glow-hover h-full p-5 sm:p-6">
                <p className="font-display text-gradient text-4xl font-bold sm:text-5xl">
                  <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm font-medium text-muted-foreground">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
