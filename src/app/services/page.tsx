import type { Metadata } from "next";
import { ClipboardCheck, PhoneCall, CalendarCheck2 } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Breadcrumb from "@/components/ui/breadcrumb";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-jsonld";
import PricingTiers from "@/components/sections/pricing-tiers";
import ServicesZigzag from "@/components/sections/services-zigzag";
import OnboardingTimeline from "@/components/sections/onboarding-timeline";
import PricingJsonLd from "@/components/seo/pricing-jsonld";
import HowToJsonLd from "@/components/seo/howto-jsonld";
import { SERVICES, ONBOARDING_STEPS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Managed IT & Cybersecurity Services",
  description:
    "Managed IT support, managed EDR with 24/7 SOC monitoring, compliance alignment, business VoIP, vCISO guidance, and cloud & backup — all from one MSP.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ label: "Services", href: "/services" }]} />
      <PricingJsonLd />
      <HowToJsonLd
        name="Crossguard Cyber onboarding process"
        description="From first call to full coverage in 20 days — what happens, and when, once you sign up for managed IT and cybersecurity services."
        steps={ONBOARDING_STEPS}
      />

      <section className="bg-grid bg-glow border-b border-border py-20 sm:py-24">
        <Container>
          <Breadcrumb items={[{ label: "Services" }]} className="mb-8" />
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Services
            </span>
            <h1 className="text-balance mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Everything your business needs to run IT with confidence
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Managed IT support and cybersecurity, delivered by one team. Explore what&apos;s
              included below, or jump straight to a free assessment to see what your business
              needs.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="/assessment"
                variant="primary"
                size="lg"
                icon={<ClipboardCheck className="h-5 w-5" aria-hidden="true" />}
              >
                Get Your Free Assessment
              </Button>
              <Button
                href="/contact"
                variant="outline"
                size="lg"
                icon={<PhoneCall className="h-5 w-5" aria-hidden="true" />}
              >
                Contact Us
              </Button>
            </div>
          </div>

          <nav aria-label="Jump to service" className="mt-12 flex flex-wrap justify-center gap-3">
            {SERVICES.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="rounded-full border border-border-strong bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {service.name}
              </a>
            ))}
            <a
              href="#pricing"
              className="rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary/15"
            >
              Plans & Pricing
            </a>
          </nav>
        </Container>
      </section>

      <section className="border-b border-border py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="One team, six systems working together"
            description="Every service below is handled by the same team, watching the same environment — not a pile of disconnected vendors you have to coordinate yourself."
          />
          <div className="mt-16">
            <ServicesZigzag />
          </div>
        </Container>
      </section>

      <section
        id="pricing"
        className="scroll-mt-24 border-b border-border bg-background-alt py-20 sm:py-28"
      >
        <Container>
          <SectionHeading
            eyebrow="Plans & Pricing"
            title="Every service, bundled into three simple tiers"
            description="Guard, Fortify, and Command scale with your business — pick the plan that fits, and every tier includes managed EDR with 24/7 SOC monitoring."
          />
          <div className="mt-14">
            <PricingTiers showComparisonTable />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Onboarding"
            title="From first call to full coverage in 20 days"
            description="Signing up doesn't mean disappearing into a queue. Here's exactly what happens, and when, from the moment you say yes."
          />
          <div className="mt-16">
            <OnboardingTimeline />
          </div>

          <div className="mx-auto mt-16 flex max-w-2xl flex-col items-center gap-5 rounded-2xl border border-border-strong bg-card p-8 text-center sm:p-10">
            <p className="text-lg font-semibold text-foreground">
              Ready to get started?
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Schedule your onboarding call and we&apos;ll walk you through what Day 1 looks
              like for your business.
            </p>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              icon={<CalendarCheck2 className="h-5 w-5" aria-hidden="true" />}
            >
              Schedule Your Onboarding Call
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
