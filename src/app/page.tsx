import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, PhoneCall } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import CTASection from "@/components/sections/cta-section";
import TypewriterText from "@/components/ui/typewriter-text";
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
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_400px] lg:gap-16">

            {/* Left — copy */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Managed IT &amp; Cybersecurity for SMBs
              </span>

              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                Your business deserves
                <span className="block min-h-[1.2em] italic text-primary whitespace-nowrap overflow-hidden">
                  <TypewriterText />
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                IT support that actually responds, security that runs around the clock, and a team that speaks plain English — not ticket numbers. One monthly rate, no long-term lock-in.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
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
                  Talk to a Real Person
                </Button>
              </div>

              {/* Social proof strip */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-8">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-4 w-4 fill-amber-400" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-foreground">5.0 rated</span>
                </div>
                <div className="h-4 w-px bg-border" aria-hidden="true" />
                <span className="text-sm text-muted-foreground">Trusted by SMBs across Virginia, NC, SC &amp; beyond</span>
              </div>
            </div>

            {/* Right — client testimonial + outcomes */}
            <div className="flex flex-col gap-4">

              {/* Outcome items */}
              <div className="rounded-2xl border border-border-strong bg-card p-5 space-y-4">
                {[
                  { heading: "A dedicated team in your corner", body: "One team that knows your business, responds fast, and speaks plain English — every time." },
                  { heading: "Your data stays protected", body: "24/7 monitoring and managed security — without the enterprise price tag." },
                  { heading: "Flat rate, no surprises", body: "Per-user pricing that scales with you. No long-term contracts required." },
                ].map(({ heading, body }) => (
                  <div key={heading} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                      <svg className="h-3 w-3 text-primary" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{heading}</p>
                      <p className="text-xs leading-relaxed text-muted-foreground mt-0.5">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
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
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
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
