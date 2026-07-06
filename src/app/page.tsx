import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, PhoneCall } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import CTASection from "@/components/sections/cta-section";
import PricingTiers from "@/components/sections/pricing-tiers";
import StatsBar from "@/components/sections/stats-bar";
import CoreValuesTimeline from "@/components/sections/core-values-timeline";
import ServiceCard from "@/components/sections/service-card";
import Differentiators from "@/components/sections/differentiators";
import FAQAccordion from "@/components/sections/faq-accordion";
import TrustBadges from "@/components/sections/trust-badges";
import CircuitBackground from "@/components/sections/circuit-background";
import PartnerCarousel from "@/components/sections/partner-carousel";
import FaqJsonLd from "@/components/seo/faq-jsonld";
import { SERVICES, HOME_FAQS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Managed IT & Cybersecurity for SMBs",
  description:
    "Crossguard Cyber delivers 24/7 monitoring, managed EDR, compliance alignment, and vCISO guidance for growing businesses. Get your free IT risk assessment today.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <FaqJsonLd faqs={HOME_FAQS} />

      {/* Hero */}
      <section className="bg-glow relative overflow-hidden border-b border-border">
        <CircuitBackground />
        <Container className="relative py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Managed IT &amp; Cybersecurity
            </span>
            <h1 className="text-balance mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Managed IT and cybersecurity, built for SMBs
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
              Crossguard Cyber keeps your business running and protected — 24/7 monitoring,
              managed EDR backed by a real SOC, and IT support that actually picks up the phone.
              No jargon. No long-term lock-in on our core plans.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href="/assessment"
                variant="primary"
                size="lg"
                icon={<ClipboardCheck className="h-5 w-5" aria-hidden="true" />}
              >
                Get Your Free IT Assessment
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

          <div className="mt-16">
            <TrustBadges />
          </div>
        </Container>
      </section>

      {/* Partner logos */}
      <section className="border-b border-border py-12">
        <Container>
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
            Built on industry-leading technology
          </p>
          <div className="mt-6">
            <PartnerCarousel />
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="border-b border-border py-14">
        <Container>
          <StatsBar />
        </Container>
      </section>

      {/* Services overview */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="One team for IT support and cybersecurity"
            description="Stop stitching together separate vendors for IT support, security, and compliance. Crossguard manages all of it, under one roof, with one point of contact."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={Math.min(index * 70, 350)}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button
              href="/services"
              variant="ghost"
              size="md"
              icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              View all services
            </Button>
          </div>
        </Container>
      </section>

      {/* Mid-page CTA */}
      <CTASection
        title="Not sure where your IT stands today?"
        description="Take the guesswork out of it. Our free assessment reviews your current setup and flags real security gaps — in plain English, with no obligation."
        primaryLabel="Start Your Free Assessment"
        secondaryLabel="Talk to Our Team"
      />

      {/* Why Crossguard */}
      <section className="border-t border-border py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Why Crossguard"
                title="Security-first IT, from a team that answers the phone"
                align="left"
                description="Most MSPs bolt security on as an afterthought. We built Crossguard around it — so every plan, at every tier, starts from a position of protection."
                className="max-w-none"
              />
              <div className="mt-8">
                <Button
                  href="/about"
                  variant="outline"
                  size="md"
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  More about Crossguard
                </Button>
              </div>
            </div>
            <Differentiators />
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section className="border-t border-border py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Plans & Pricing"
            title="Managed IT and cybersecurity, built for SMBs"
            description="Straightforward, per-user pricing with no long-term contract on our core plans. Pick the level of protection that fits your business today — scale up whenever you're ready."
          />
          <div className="mt-14">
            <PricingTiers />
          </div>
        </Container>
      </section>

      {/* Core values */}
      <section className="border-t border-border py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our values"
            title="What Partnering with Crossguard Means"
          />
          <div className="mt-14">
            <CoreValuesTimeline />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-border py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <SectionHeading
                eyebrow="FAQ"
                title="Common questions"
                align="left"
                className="max-w-none"
              />
              <p className="mt-4 text-sm text-muted-foreground">
                Don&apos;t see your question here?{" "}
                <Link href="/contact" className="font-semibold text-primary hover:underline">
                  Get in touch
                </Link>{" "}
                and we&apos;ll walk you through it.
              </p>
            </div>
            <div className="lg:col-span-2">
              <FAQAccordion items={HOME_FAQS} />
            </div>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <div className="pb-20 sm:pb-28">
        <CTASection
          title="Ready to stop worrying about IT and security?"
          description="Get a free, no-obligation IT risk assessment and see exactly where your business stands."
        />
      </div>
    </>
  );
}
