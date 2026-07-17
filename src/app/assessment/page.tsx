import type { Metadata } from "next";
import { ShieldCheck, ScanSearch, FileCheck2, PhoneCall } from "lucide-react";
import Container from "@/components/ui/container";
import Breadcrumb from "@/components/ui/breadcrumb";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-jsonld";
import SectionHeading from "@/components/ui/section-heading";
import TrustBadges from "@/components/sections/trust-badges";
import QuizEngine from "@/components/assessment/quiz-engine";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import HowToJsonLd from "@/components/seo/howto-jsonld";

export const metadata: Metadata = {
  title: "Free IT Risk Assessment",
  description:
    "Get a free, no-obligation IT and cybersecurity risk assessment for your business. See exactly what's working, what's exposed, and what to fix first.",
  alternates: { canonical: "/assessment" },
};

const STEPS = [
  {
    title: "Answer a few questions",
    description:
      "Tell us about your current setup — team size, systems in place, and any past security incidents.",
    icon: ScanSearch,
  },
  {
    title: "We review your environment",
    description:
      "Our team evaluates your infrastructure, security controls, and risk exposure against industry benchmarks.",
    icon: ShieldCheck,
  },
  {
    title: "Get your risk report",
    description:
      "You'll receive a clear, jargon-free breakdown of what's working, what's exposed, and what to prioritize.",
    icon: FileCheck2,
  },
];

const CHECKLIST = [
  "Endpoint protection & managed detection coverage",
  "Multi-factor authentication across critical systems",
  "Backup integrity and disaster recovery readiness",
  "Patch management and update cadence",
  "Email security and phishing exposure",
  "Compliance alignment (HIPAA, PCI-DSS)",
];

export default function AssessmentPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ label: "Free IT Assessment", href: "/assessment" }]} />
      <HowToJsonLd
        name="How the Crossguard Cyber free IT risk assessment works"
        description="Three steps to a clearer picture of your business's IT and security risk."
        steps={STEPS}
      />
      <section className="bg-grid bg-glow border-b border-border py-20 sm:py-24">
        <Container>
          <Breadcrumb items={[{ label: "Free IT Assessment" }]} className="mb-8" />
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Free IT Risk Assessment
              </span>
              <h1 className="text-balance mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Find out where your business is exposed — before an attacker does
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Our free assessment gives you a clear, no-obligation picture of your current IT
                and security posture, plus a prioritized list of what to fix first. No sales
                pitch — just answers.
              </p>
              <div className="mt-8">
                <Button href="#start-assessment" variant="primary" size="lg">
                  Start Your Free Assessment
                </Button>
              </div>
              <div className="mt-10">
                <TrustBadges />
              </div>
            </div>

            <div className="rounded-2xl border border-border-strong bg-card p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
                What we check
              </h2>
              <ul className="mt-5 space-y-3">
                {CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-foreground"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-border py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="Three steps to a clearer picture of your risk"
          />
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 100}>
                <div className="group relative rounded-2xl border border-border-strong bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)]">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground/90">
                    Step {index + 1}
                  </span>
                  <span className="mt-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="start-assessment" className="scroll-mt-24 py-20 sm:py-28">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Get started"
            title="Start your free assessment"
            description="Takes about 5 minutes. No obligation, no pressure — just a clear view of where you stand."
          />
          <div className="mt-10">
            <QuizEngine />
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Prefer to talk it through first?{" "}
            <Button href="/contact" variant="ghost" size="md" icon={<PhoneCall className="h-4 w-4" aria-hidden="true" />}>
              Contact our team
            </Button>
          </p>
        </Container>
      </section>
    </>
  );
}
