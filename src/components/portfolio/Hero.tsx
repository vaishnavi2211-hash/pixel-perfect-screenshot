import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Cloud, Code2, Download, Mail, Pause, Play, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

function useTypewriter(words: readonly string[], paused: boolean) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (paused) return;
    const word = words[index % words.length] ?? "";
    let delay = deleting ? 35 : 75;
    if (!deleting && text === word) delay = 1700;
    if (deleting && text === "") delay = 300;
    const timer = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, paused, words]);

  return text;
}

/** Drifting dots joined by faint lines; skipped when motion is reduced. */
function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const color = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const count = window.innerWidth < 768 ? 26 : 54;
    const points = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0005,
      vy: (Math.random() - 0.5) * 0.0005,
      r: Math.random() * 1.4 + 0.6,
    }));
    let w = 0;
    let h = 0;
    let raf = 0;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (document.hidden || window.scrollY > h) return;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        if (!a) continue;
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          if (!b) continue;
          const dist = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (dist < 140) {
            ctx.globalAlpha = (1 - dist / 140) * 0.18;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x * w, a.y * h);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.stroke();
          }
        }
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />;
}

const chips = [
  { icon: Cloud, label: "AWS Cloud", className: "-left-4 top-6 sm:-left-12", delay: "0s" },
  { icon: Terminal, label: "DevOps", className: "-right-3 bottom-12 sm:top-24 sm:-right-10 sm:bottom-auto", delay: "1.6s" },
  { icon: Code2, label: "Python", className: "bottom-4 left-0 sm:-left-6", delay: "3.1s" },
] as const;

function Portrait() {
  return (
    <div className="relative mx-auto size-64 sm:size-80 lg:size-[22rem]">
      <div
        aria-hidden
        className="bg-gradient-primary absolute -inset-6 rounded-full opacity-25 blur-3xl"
      />
      <div className="bg-gradient-primary relative size-full rounded-full p-[3px]">
        <div className="relative flex size-full items-center justify-center overflow-hidden rounded-full bg-surface">
          {profile.photoUrl ? (
            <img
              src={profile.photoUrl}
              alt={profile.name}
              fetchPriority="high"
              className="size-full object-cover"
            />
          ) : (
            <>
              <div aria-hidden className="bg-grid absolute inset-0 opacity-70" />
              <span
                role="img"
                aria-label={`${profile.name} initials`}
                className="font-display text-gradient relative text-7xl font-bold tracking-tighter sm:text-8xl"
              >
                {profile.initials}
              </span>
            </>
          )}
        </div>
      </div>
      {chips.map((chip) => (
        <div
          key={chip.label}
          className={`glass-card animate-float absolute flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-foreground ${chip.className}`}
          style={{ animationDelay: chip.delay }}
        >
          <chip.icon className="size-4 text-primary" />
          {chip.label}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const [userPaused, setUserPaused] = useState(false);
  const paused = userPaused || Boolean(reduce);
  const typed = useTypewriter(profile.roles, paused);

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="home" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-drift absolute -top-40 -left-32 size-[34rem] rounded-full bg-primary/20 blur-[120px]" />
        <div className="animate-drift absolute top-1/3 -right-40 size-[30rem] rounded-full bg-primary-glow/15 blur-[130px] [animation-delay:-6s]" />
        <ParticleField />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
          className="min-w-0 text-center lg:text-left"
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary"
          >
            <span className="size-1.5 rounded-full bg-primary-glow" />
            Open to entry-level IT opportunities
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl leading-[1.05] font-bold text-foreground sm:text-6xl lg:text-7xl"
          >
            Durga Vaishnavi <span className="text-gradient">Seshapu</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 flex min-h-9 items-center justify-center gap-2 lg:justify-start"
          >
            <p className="font-display text-xl font-medium text-foreground sm:text-2xl">
              <span className="sr-only">{profile.roles.join(", ")}</span>
              <span aria-hidden>
                <span className="text-muted-foreground">&gt; </span>
                {typed}
                <span className="animate-blink ml-0.5 inline-block h-6 w-0.5 translate-y-1 bg-primary" />
              </span>
            </p>
            {reduce ? null : (
              <button
                type="button"
                onClick={() => setUserPaused((v) => !v)}
                aria-label={userPaused ? "Play title animation" : "Pause title animation"}
                className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                {userPaused ? <Play className="size-3" /> : <Pause className="size-3" />}
              </button>
            )}
          </motion.div>

          <motion.p variants={item} className="mt-3 text-sm text-muted-foreground">
            {profile.title}
          </motion.p>

          <motion.p
            variants={item}
            className="font-display mt-7 text-lg text-foreground italic sm:text-xl"
          >
            “{profile.tagline}”
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground lg:mx-0"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <Button asChild variant="hero" size="xl">
              <a href="#projects">
                Explore My Work
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={profile.resumeUrl} download={profile.resumeFileName}>
                <Download />
                Download Resume
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#contact">
                <Mail />
                Contact Me
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-card glow-hover flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary"
            >
              <FaGithub className="size-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-card glow-hover flex size-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary"
            >
              <FaLinkedinIn className="size-5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="order-first lg:order-last"
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}
