import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Mail } from "lucide-react";

import { footerTagline, navItems, profile } from "@/lib/portfolio-data";

import { Logo } from "./Navbar";

export function Footer() {
  const socials = [
    { href: profile.github, label: "GitHub profile", icon: FaGithub, external: true },
    { href: profile.linkedin, label: "LinkedIn profile", icon: FaLinkedinIn, external: true },
    { href: `mailto:${profile.email}`, label: "Send an email", icon: Mail, external: false },
  ];

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Logo />
              <p className="font-display text-lg font-semibold text-foreground">{profile.name}</p>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{profile.footerTitle}</p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                >
                  <s.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="italic">{footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
