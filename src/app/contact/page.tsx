import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import Container from "@/components/ui/container";
import Breadcrumb from "@/components/ui/breadcrumb";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-jsonld";
import ContactForm from "@/components/sections/contact-form";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Crossguard Cyber for managed IT support, cybersecurity, or a free IT risk assessment.",
  alternates: { canonical: "/contact" },
};

const CONTACT_ROWS = [
  {
    icon: Mail,
    label: "Email",
    lines: [BUSINESS.email],
    href: `mailto:${BUSINESS.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    lines: [
      `IT Support: ${BUSINESS.phoneDisplay} Option 1`,
      `Sales: ${BUSINESS.phoneDisplay} Option 2`,
    ],
    href: `tel:${BUSINESS.phoneHref}`,
  },
  {
    icon: MapPin,
    label: "Location",
    lines: ["Hampton Roads, VA"],
  },
  {
    icon: Clock,
    label: "Business Hours",
    lines: [BUSINESS.hoursLine],
    accent: BUSINESS.hoursOnCall,
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ label: "Contact", href: "/contact" }]} />
      <section className="bg-grid bg-glow py-20 sm:py-24">
      <Container>
        <Breadcrumb items={[{ label: "Contact" }]} className="mb-8" />
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Contact Us
          </span>
          <h1 className="text-balance mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Let&apos;s talk about your IT and security
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Whether you have a quick question or want a full walkthrough of our plans, our team
            typically responds within one business day.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          <div className="rounded-2xl border border-border-strong bg-card p-8 lg:sticky lg:top-28">
            <h2 className="text-lg font-bold text-foreground">Contact Information</h2>
            <div className="mt-6 space-y-6">
              {CONTACT_ROWS.map((row) => (
                <div key={row.label} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <row.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{row.label}</p>
                    {row.lines.map((line) =>
                      row.href ? (
                        <a
                          key={line}
                          href={row.href}
                          className="block text-sm text-muted-foreground transition-colors hover:text-primary"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-sm text-muted-foreground">
                          {line}
                        </p>
                      )
                    )}
                    {row.accent && (
                      <p className="mt-0.5 text-sm font-semibold text-primary">{row.accent}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
    </>
  );
}
