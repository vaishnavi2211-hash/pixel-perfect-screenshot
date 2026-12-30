import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { contact, profile } from "@/lib/portfolio-data";

import { Reveal, Section } from "./shared";

const fieldClass = "h-11 rounded-xl border-border bg-background/50 px-4";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-destructive">
      {message}
    </p>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const submit = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: (values: ContactInput) => submit({ data: values }),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    try {
      const result = await mutation.mutateAsync(values);
      if (result.ok) {
        setStatus("sent");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="glass-card space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            autoComplete="name"
            className={`mt-2 ${fieldClass}`}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
          <FieldError id="contact-name-error" message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            className={`mt-2 ${fieldClass}`}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="contact-email-error" message={errors.email?.message} />
        </div>
      </div>
      <div>
        <Label htmlFor="contact-subject">Subject</Label>
        <Input
          id="contact-subject"
          className={`mt-2 ${fieldClass}`}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          {...register("subject")}
        />
        <FieldError id="contact-subject-error" message={errors.subject?.message} />
      </div>
      <div>
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={6}
          className="mt-2 rounded-xl border-border bg-background/50 px-4 py-3"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          {...register("message")}
        />
        <FieldError id="contact-message-error" message={errors.message?.message} />
      </div>

      {/* Hidden from people; bots that fill it are stored but not forwarded. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <Button
        type="submit"
        variant="hero"
        size="xl"
        disabled={mutation.isPending}
        className="w-full sm:w-auto"
      >
        {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
        {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>

      <div aria-live="polite">
        {status === "sent" ? (
          <p className="flex items-start gap-2.5 rounded-xl border border-primary/40 bg-primary/10 p-4 text-sm text-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
            Thank you — your message has been sent.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="flex items-start gap-2.5 rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-foreground">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
            <span>
              Your message could not be sent. Please try again, or email{" "}
              <a className="text-primary underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}

export function Contact() {
  const details = [
    { icon: MapPin, label: "Location", value: profile.location, href: undefined },
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  ];

  return (
    <Section id="contact" eyebrow="07 — Contact" title={contact.heading}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <Reveal>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            {contact.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-8 space-y-4">
            {details.map((d) => (
              <li key={d.label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
                  <d.icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs tracking-wider text-muted-foreground uppercase">
                    {d.label}
                  </p>
                  {d.href ? (
                    <a
                      href={d.href}
                      className="block truncate text-base text-foreground transition-colors hover:text-primary"
                    >
                      {d.value}
                    </a>
                  ) : (
                    <p className="text-base text-foreground">{d.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="pill">
              <a href={`mailto:${profile.email}`}>
                <Mail />
                Email Me
              </a>
            </Button>
            <Button asChild variant="glass" size="pill">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn />
                Connect on LinkedIn
              </a>
            </Button>
            <Button asChild variant="glass" size="pill">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <FaGithub />
                GitHub Profile
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
