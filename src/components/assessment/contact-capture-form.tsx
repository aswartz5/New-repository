"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Button from "@/components/ui/button";
import { EMPLOYEE_COUNT_OPTIONS, type ContactInfo } from "@/lib/quiz";

const inputClass =
  "w-full rounded-lg border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none";

export type SubmissionMeta = {
  honeypot: string;
  elapsedMs: number;
};

export default function ContactCaptureForm({
  onSubmit,
  submitting,
}: {
  onSubmit: (info: ContactInfo, meta: SubmissionMeta) => void;
  submitting?: boolean;
}) {
  const formId = useId();
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const renderedAt = useRef(Date.now());

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const info: ContactInfo = {
      firstName: String(form.get("firstName") ?? "").trim(),
      lastName: String(form.get("lastName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      companyName: String(form.get("companyName") ?? "").trim(),
      employeeCount: String(form.get("employeeCount") ?? ""),
    };
    const meta: SubmissionMeta = {
      honeypot: String(form.get("company_site") ?? ""),
      elapsedMs: Date.now() - renderedAt.current,
    };

    if (!info.firstName || !info.email) {
      setError("Please enter your name and email to see your results.");
      return;
    }
    if (!consent) {
      setError("Please confirm you agree to be contacted so we can send your report.");
      return;
    }
    setError(null);
    onSubmit(info, meta);
  }

  return (
    <div className="rounded-2xl border border-border-strong bg-card p-8 sm:p-10">
      <h2 className="text-xl font-bold text-foreground">Almost there — where should we send it?</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Enter your info to unlock your full report and personalized recommendations.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor={`${formId}-company_site`}>Company Site</label>
          <input
            id={`${formId}-company_site`}
            name="company_site"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-firstName`} className="text-sm font-medium text-foreground">
              First Name<span className="text-primary">*</span>
            </label>
            <input
              id={`${formId}-firstName`}
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              className={`mt-1.5 ${inputClass}`}
              placeholder="Jane"
            />
          </div>
          <div>
            <label htmlFor={`${formId}-lastName`} className="text-sm font-medium text-foreground">
              Last Name
            </label>
            <input
              id={`${formId}-lastName`}
              name="lastName"
              type="text"
              autoComplete="family-name"
              className={`mt-1.5 ${inputClass}`}
              placeholder="Doe"
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="text-sm font-medium text-foreground">
            Email<span className="text-primary">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            className={`mt-1.5 ${inputClass}`}
            placeholder="jane@yourcompany.com"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-phone`} className="text-sm font-medium text-foreground">
              Phone
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              className={`mt-1.5 ${inputClass}`}
              placeholder="(757) 555-0100"
            />
          </div>
          <div>
            <label htmlFor={`${formId}-companyName`} className="text-sm font-medium text-foreground">
              Company Name
            </label>
            <input
              id={`${formId}-companyName`}
              name="companyName"
              type="text"
              autoComplete="organization"
              className={`mt-1.5 ${inputClass}`}
              placeholder="Your company"
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${formId}-employeeCount`} className="text-sm font-medium text-foreground">
            Company Size
          </label>
          <select
            id={`${formId}-employeeCount`}
            name="employeeCount"
            defaultValue={EMPLOYEE_COUNT_OPTIONS[0]}
            className={`mt-1.5 ${inputClass}`}
          >
            {EMPLOYEE_COUNT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option} employees
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong bg-background accent-primary"
          />
          By submitting, you agree to be contacted by Crossguard Cyber via phone, email, or text
          regarding your results.
        </label>

        {error && <p className="text-sm font-medium text-destructive">{error}</p>}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Preparing Your Report..." : "Show Me My Full Report"}
        </Button>
      </form>
    </div>
  );
}
