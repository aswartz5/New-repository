import type { Metadata } from "next";
import { CheckCircle2, ClipboardCheck, PhoneCall } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import { ICON_MAP } from "@/components/ui/icon-map";
import CTASection from "@/components/sections/cta-section";
import PricingTiers from "@/components/sections/pricing-tiers";
import Reveal from "@/components/ui/reveal";
import PricingJsonLd from "@/components/seo/pricing-jsonld";
import { SERVICES } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Managed IT & Cybersecurity Services",
  description:
    "Managed IT support, managed EDR with 24/7 SOC monitoring, compliance alignment, business VoIP, vCISO guidance, and cloud & backup — all from one MSP.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PricingJsonLd />

      <section className="bg-grid bg-glow border-b border-border py-20 sm:py-24">
        <Container>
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

      {SERVICES.map((service, index) => {
        const Icon = ICON_MAP[service.icon];
        const alt = index % 2 === 1;
        return (
          <section
            key={service.slug}
            id={service.slug}
            className={cn("scroll-mt-24 border-b border-border py-20", alt && "bg-background-alt")}
          >
            <Container>
              <Reveal>
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                  <div>
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {service.name}
                    </h2>
                    <p className="mt-3 text-sm font-medium text-primary">{service.definition}</p>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                    <div className="mt-8">
                      <Button href="/contact" variant="outline" size="md">
                        Ask about {service.name}
                      </Button>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 rounded-xl border border-border-strong bg-card p-4 text-sm text-foreground transition-colors duration-200 hover:border-primary/50"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </Container>
          </section>
        );
      })}

      <section
        id="pricing"
        className="scroll-mt-24 border-t border-border bg-background-alt py-20 sm:py-28"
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

      <div className="pb-20 sm:pb-28">
        <CTASection
          title="Still not sure which services you need?"
          description="Get a free IT assessment and we'll tell you exactly where the gaps are — no sales pressure, just a clear picture."
        />
      </div>
    </>
  );
}
