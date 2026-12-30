import {
  BarChart3,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Globe,
  Terminal,
  Webhook,
  Workflow,
} from "lucide-react";
import type { ComponentType } from "react";
import { FaAws, FaJava } from "react-icons/fa";
import {
  SiCss,
  SiGit,
  SiGithub,
  SiGnubash,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiPython,
  SiReact,
} from "react-icons/si";

import { skillGroups } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

type Icon = ComponentType<{ className?: string }>;

const skillIcons: Record<string, Icon> = {
  Python: SiPython,
  "Java (Basics)": FaJava,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  "React.js": SiReact,
  "REST APIs": Webhook,
  SQL: Database,
  Tableau: BarChart3,
  "AWS EC2": FaAws,
  "AWS S3": FaAws,
  "AWS IAM": FaAws,
  "AWS VPC": FaAws,
  "AWS ALB": FaAws,
  "Cloud Fundamentals": Cloud,
  "Linux Commands": SiLinux,
  "Bash Scripting": SiGnubash,
  Git: SiGit,
  GitHub: SiGithub,
  "CI/CD Fundamentals": Workflow,
};

const groupIcons: readonly Icon[] = [Code2, Globe, Database, Cloud, Terminal, GitBranch];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="04 — Skills"
      title="Technical Skills"
      description="The languages, platforms and tools I have worked with through coursework, internships and projects."
      className="bg-surface/40"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const GroupIcon = groupIcons[i] ?? Code2;
          return (
            <Reveal key={group.title} delay={0.06 * i}>
              <article className="glass-card glow-hover h-full p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
                    <GroupIcon className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const SkillIcon = skillIcons[skill] ?? Code2;
                    return (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/50 px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        <SkillIcon className="size-4 shrink-0 text-primary" />
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
