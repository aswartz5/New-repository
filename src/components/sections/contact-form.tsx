"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import Script from "next/script";
import Button from "@/components/ui/button";
import { EMPLOYEE_COUNT_OPTIONS } from "@/lib/quiz";

const inputClass =
  "w-full rounded-lg border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none";

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

export default function ContactForm() {
  const formId = useId();
  const renderedAt = useRef<number | null>(null);
  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function getRecaptchaToken(): Promise<string> {
    if (!RECAPTCHA_SITE_KEY || !window.grecaptcha) return "";
    try {
      return await new Promise<string>((resolve, reject) => {
        window.grecaptcha!.ready(() => {
          window
            .grecaptcha!.execute(RECAPTCHA_SITE_KEY, { action: "contact_submit" })
            .then(resolve)
            .catch(reject);
        });
      });
    } catch {
      return "";
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const info = {
      fullName: String(form.get("fullName") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      companySize: String(form.get("companySize") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
    };

    if (!info.fullName || !info.email || !info.message) {
      setError("Please fill in your name, email, and a short message.");
      return;
    }
    if (!consent) {
      setError("Please confirm you agree to be contacted so we can follow up.");
      return;
    }
    setError(null);
    setSubmitting(true);

    const recaptchaToken = await getRecaptchaToken();

    try {
      const res = await fetch("/api/contact-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...info,
          security: {
            honeypot: String(form.get("company_site") ?? ""),
            elapsedMs: renderedAt.current ? Date.now() - renderedAt.current : 0,
            recaptchaToken,
          },
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setError("Something went wrong sending your message. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border-strong bg-card p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-bold text-foreground">Message sent</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks for reaching out — our team typically responds within one business day.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border-strong bg-card p-8">
      {RECAPTCHA_SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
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

        <div>
          <label htmlFor={`${formId}-fullName`} className="text-sm font-medium text-foreground">
            Full Name<span className="text-primary">*</span>
          </label>
          <input
            id={`${formId}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            className={`mt-1.5 ${inputClass}`}
            placeholder="Enter your full name"
          />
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
            placeholder="your@email.com"
          />
        </div>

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
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-companySize`} className="text-sm font-medium text-foreground">
            Company Size
          </label>
          <select
            id={`${formId}-companySize`}
            name="companySize"
            defaultValue=""
            className={`mt-1.5 ${inputClass}`}
          >
            <option value="" disabled>
              Select company size
            </option>
            {EMPLOYEE_COUNT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option} employees
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className="text-sm font-medium text-foreground">
            Your Message<span className="text-primary">*</span>
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={4}
            required
            className={`mt-1.5 resize-none ${inputClass}`}
            placeholder="Type your message here"
          />
        </div>

        <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong bg-background accent-primary"
          />
          By submitting, you agree to be contacted by Crossguard Cyber via phone, email, or text
          regarding your inquiry.
        </label>

        {error && <p className="text-sm font-medium text-destructive">{error}</p>}

        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Sending..." : "Send Message"}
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
