"use client";

import { useEffect, useRef, useState } from "react";

type Errors = Partial<Record<string, string>>;

const REQUIRED = ["arrival", "nights", "guests", "name", "email"] as const;

/**
 * The ask, at the end of the day. Labels above inputs, inline errors below
 * (associated via aria-describedby), focus moves to the first invalid field,
 * a dedicated status region announces a summary (never the per-field
 * repeats), and the success line receives focus when it replaces the form.
 * Submission endpoint: NEEDS-CLIENT-INPUT (currently completes locally).
 */
export function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState("");
  const successRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  function validate(data: FormData): Errors {
    const next: Errors = {};
    for (const field of REQUIRED) {
      if (!String(data.get(field) ?? "").trim()) next[field] = "We need this one.";
    }
    const email = String(data.get("email") ?? "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "That email does not look complete.";
    }
    const arrival = String(data.get("arrival") ?? "");
    if (arrival && new Date(arrival) < new Date(new Date().toDateString())) {
      next.arrival = "That date has already happened.";
    }
    return next;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    const count = Object.keys(found).length;
    if (count > 0) {
      const text =
        count === 1 ? "One field needs an answer." : `${count} fields need an answer.`;
      /* Clear before setting so a repeat submit with the same count is
         re-announced by the live region instead of staying silent. */
      setSummary("");
      window.requestAnimationFrame(() => setSummary(text));
      const firstInvalid = REQUIRED.find((f) => found[f]);
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
      return;
    }
    setSummary("");
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  }

  /* No `focus:outline-none`: the global :focus-visible ring must not depend
     on cascade order to survive (gauntlet round-4 near-miss). The border
     color change is a second indicator, not the only one. */
  const inputClass = (name: string) =>
    `w-full border-b bg-transparent py-4 text-bone placeholder:text-bone/55 focus:border-amber transition-[border-color] duration-700 ${
      errors[name] ? "border-kokum-light" : "border-bone/60"
    }`;
  const labelClass =
    "block text-[0.8125rem] uppercase tracking-[0.14em] text-bone/80";
  const errorClass = "mt-2 text-sm text-kokum-light";

  function field(
    name: (typeof REQUIRED)[number] | "note",
    label: string,
    input: React.ReactNode
  ) {
    return (
      <div>
        <label htmlFor={name} className={labelClass}>
          {label}
        </label>
        {input}
        {errors[name] && (
          <p id={`${name}-error`} className={errorClass}>
            {errors[name]}
          </p>
        )}
      </div>
    );
  }

  const a11y = (name: string, required = true) => ({
    id: name,
    name,
    required,
    "aria-required": required || undefined,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: inputClass(name),
  });

  return (
    <div>
      {/* Dedicated status region: summary only, mounted from first render. */}
      <p aria-live="polite" className={summary ? `${errorClass} mb-6` : "sr-only"}>
        {summary}
      </p>

      {status === "sent" ? (
        <p
          ref={successRef}
          tabIndex={-1}
          className="font-display text-3xl leading-snug text-bone outline-none md:text-4xl"
        >
          Received. We will write back within a day.
        </p>
      ) : (
        <form onSubmit={onSubmit} noValidate aria-label="Enquiry" className="grid gap-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {field("arrival", "Arrival", <input type="date" {...a11y("arrival")} />)}
            {field("nights", "Nights", <input type="number" min={1} max={60} {...a11y("nights")} />)}
            {field("guests", "Guests", <input type="number" min={1} max={6} {...a11y("guests")} />)}
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {field("name", "Name", <input type="text" autoComplete="name" {...a11y("name")} />)}
            {field("email", "Email", <input type="email" autoComplete="email" {...a11y("email")} />)}
          </div>
          {field(
            "note",
            "Anything we should know",
            <textarea rows={3} {...a11y("note", false)} />
          )}
          <div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="flex min-h-11 items-center rounded-full bg-kokum px-8 py-3.5 text-[0.8125rem] uppercase tracking-[0.14em] text-bone transition-[background-color] duration-700 ease-[var(--ease-tide)] hover:bg-kokum-deep active:scale-[0.99] disabled:opacity-70"
            >
              {status === "sending" ? "Sending…" : "Send enquiry"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
