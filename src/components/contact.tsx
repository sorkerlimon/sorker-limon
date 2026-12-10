"use client";

import { useState, type FormEvent } from "react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

type Status = "idle" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !subject || !message || !email.includes("@")) {
      setStatus("error");
      return;
    }

    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus("success");
    form.reset();
  }

  return (
    <section id="contact" className="scroll-mt-32 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-[#0b1018] px-5 py-12 sm:px-10 sm:py-16 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(620px_320px_at_12%_0%,rgba(241,90,59,0.2),transparent_60%),radial-gradient(520px_280px_at_100%_100%,rgba(78,126,176,0.14),transparent_55%)]"
          />
          <div className="relative grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                {site.contact.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.035em] whitespace-pre-line sm:text-5xl lg:text-6xl">
                {site.contact.title}
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                {site.contact.lede}
              </p>
              <ul className="mt-8 space-y-3">
                {site.contact.channels.map((channel) => (
                  <li key={channel.label}>
                    <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                      {channel.label}
                    </p>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="mt-1 inline-block text-lg font-medium underline decoration-accent/40 underline-offset-4 transition hover:text-accent"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-lg text-muted/70">{channel.value}</p>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08}>
              <form
                onSubmit={onSubmit}
                className="rounded-2xl border border-line bg-card/80 p-5 backdrop-blur-sm sm:p-7"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" name="name" autoComplete="name" required />
                  <Field label="Email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="mt-4">
                  <Field label="Subject" name="subject" required />
                </div>
                <div className="mt-4">
                  <label className="block">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                      Message
                    </span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-[15px] outline-none transition focus:border-accent"
                    />
                  </label>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-6 text-[15px] font-semibold text-white transition hover:brightness-110 motion-safe:active:scale-[0.98]"
                  >
                    Send Message
                    <span aria-hidden="true">→</span>
                  </button>
                  <p
                    className={cn(
                      "text-sm",
                      status === "success" && "text-dot",
                      status === "error" && "text-accent",
                      status === "idle" && "text-muted",
                    )}
                    role="status"
                    aria-live="polite"
                  >
                    {status === "success"
                      ? "Opening your email client…"
                      : status === "error"
                        ? "Please fill every field with a valid email."
                        : "Messages open in your email client."}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="mt-2 w-full rounded-xl border border-line bg-background px-4 py-3 text-[15px] outline-none transition focus:border-accent"
      />
    </label>
  );
}
