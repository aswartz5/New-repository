"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import Button from "@/components/ui/button";
import { EMPLOYEE_COUNT_OPTIONS, type ContactInfo } from "@/lib/quiz";

const inputClass =
  "w-full rounded-lg border border-border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus:border-primary";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

export type SubmissionMeta = {
  honeypot: string;
  elapsedMs: number;
  recaptchaToken: string;
};

export default function ContactCaptureForm({
  onSubmit,
  submitting,
}: {
  onSubmit: (info: ContactInfo, meta: SubmissionMeta) => void;
  submitting?: boolean;
}) {
  const formId = useId();
  const errorId = `${formId}-form-error`;
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [verifying, setVerifying] = useState(false);
  const renderedAt = useRef(Date.now());

  async function getRecaptchaToken(): Promise<string> {
    if (!RECAPTCHA_SITE_KEY || !window.grecaptcha) return "";
    try {
      return await new Promise<string>((resolve, reject) => {
        window.grecaptcha!.ready(() => {
          window
            .grecaptcha!.execute(RECAPTCHA_SITE_KEY, { action: "assessment_submit" })
            .then(resolve)
            .catch(reject);
        });
      });
    } catch {
      // Non-blocking: if reCAPTCHA fails to load/execute, the honeypot and
      // timing checks still apply server-side.
      return "";
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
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

    const missing: string[] = [];
    if (!info.firstName) missing.push("firstName");
    if (!info.email) missing.push("email");
    if (missing.length > 0) {
      setInvalidFields(missing);
      setError("Please enter your name and email to see your results.");
      return;
    }
    if (!consent) {
      setInvalidFields(["consent"]);
      setError("Please confirm you agree to be contacted so we can send your report.");
      return;
    }
    setInvalidFields([]);
    setError(null);

    setVerifying(true);
    const recaptchaToken = await getRecaptchaToken();
    setVerifying(false);

    const meta: SubmissionMeta = {
      honeypot: String(form.get("company_site") ?? ""),
      elapsedMs: Date.now() - renderedAt.current,
      recaptchaToken,
    };
    onSubmit(info, meta);
  }

  return (
    <div className="rounded-2xl border border-border-strong bg-card p-8 sm:p-10">
      {RECAPTCHA_SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
      )}
      <h2 className="text-xl font-bold text-foreground">Almost there — where should we send it?</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Enter your info to unlock your full report and personalized recommendations.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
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

        <p className="text-xs text-muted-foreground">
          Fields marked <span className="text-primary">*</span> are required.
        </p>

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
              aria-invalid={invalidFields.includes("firstName")}
              aria-describedby={invalidFields.includes("firstName") ? errorId : undefined}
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
            aria-invalid={invalidFields.includes("email")}
            aria-describedby={invalidFields.includes("email") ? errorId : undefined}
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
            aria-invalid={invalidFields.includes("consent")}
            aria-describedby={invalidFields.includes("consent") ? errorId : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-input bg-background accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          By submitting, you agree to be contacted by Crossguard Cyber via phone, email, or text
          regarding your results.
        </label>

        {error && (
          <p id={errorId} role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={submitting || verifying}
        >
          {verifying
            ? "Verifying..."
            : submitting
              ? "Preparing Your Report..."
              : "Show Me My Full Report"}
        </Button>

        {RECAPTCHA_SITE_KEY && (
          <p className="text-center text-xs text-muted-foreground/90">
            This site is protected by reCAPTCHA and the Google{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="https://policies.google.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary"
            >
              Terms of Service
            </a>{" "}
            apply.
          </p>
        )}
      </form>
    </div>
  );
}
