import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ClipboardCheck,
  PhoneCall,
  MapPin,
  Building2,
  ShieldCheck,
  Headphones,
  Lock,
  RefreshCw,
  BookOpen,
} from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import CTASection from "@/components/sections/cta-section";
import FAQAccordion from "@/components/sections/faq-accordion";
import FaqJsonLd from "@/components/seo/faq-jsonld";
import Breadcrumb from "@/components/ui/breadcrumb";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-jsonld";
import { getCityBySlug, CITY_SLUGS } from "@/lib/cities";
import { BUSINESS, SITE_URL, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ city: string }> };

export async function generateStaticParams() {
  return CITY_SLUGS.map((slug) => ({ city: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: slug } = await params;
  const data = getCityBySlug(slug);
  if (!data) return {};
  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: `/${data.slug}` },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      url: `${SITE_URL}/${data.slug}`,
      type: "website",
    },
  };
}

const SERVICES = [
  {
    icon: Headphones,
    name: "Managed IT Support",
    desc: "Help desk, device management, and proactive monitoring — one flat monthly rate.",
  },
  {
    icon: ShieldCheck,
    name: "SOC-Backed Cybersecurity",
    desc: "24/7 threat monitoring and endpoint detection backed by a real security operations center.",
  },
  {
    icon: Lock,
    name: "Email & Identity Security",
    desc: "Stop phishing and business email compromise before they reach your inbox.",
  },
  {
    icon: RefreshCw,
    name: "Backup & Disaster Recovery",
    desc: "Encrypted offsite backups and tested recovery plans so downtime stays minutes, not days.",
  },
  {
    icon: BookOpen,
    name: "Compliance Alignment",
    desc: "HIPAA, PCI-DSS, and cyber-insurance readiness — documentation included.",
  },
  {
    icon: Building2,
    name: "vCISO & Strategy",
    desc: "A virtual CISO to guide your security posture and advise leadership without the full-time cost.",
  },
];

export default async function CityPage({ params }: Props) {
  const { city: slug } = await params;
  const data = getCityBySlug(slug);
  if (!data) notFound();

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_NAME,
    url: SITE_URL,
    telephone: BUSINESS.phoneDisplay,
    email: BUSINESS.email,
    areaServed: [
      {
        "@type": "City",
        name: data.city,
        containedInPlace: {
          "@type": "State",
          name: data.state,
          containedInPlace: { "@type": "Country", name: "United States" },
        },
      },
      ...data.nearbyAreas.map((area) => ({
        "@type": "City",
        name: area.replace(", VA", "").replace(", NC", ""),
      })),
    ],
    serviceType: [
      "Managed IT Services",
      "Managed Security Services",
      "Cybersecurity",
      "IT Support",
      "HIPAA Compliance IT",

    ],
    address: {
      "@type": "PostalAddress",
      addressRegion: "VA",
      addressCountry: "US",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <FaqJsonLd faqs={data.faqs} />
      <BreadcrumbJsonLd
        items={[{ label: `IT Services ${data.city}, ${data.stateAbbr}`, href: `/${data.slug}` }]}
      />

      {/* Hero */}
      <section className="bg-glow relative overflow-hidden border-b border-border">
        <Container className="relative py-20 sm:py-28">
          <div className="max-w-3xl">
            <Breadcrumb
              items={[{ label: `IT Services ${data.city}, ${data.stateAbbr}` }]}
              className="mb-6"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              Serving {data.city}, {data.stateAbbr}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              {data.heroHeadline}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {data.heroSub}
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

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-8">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-4 w-4 fill-amber-400"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-semibold text-foreground">5.0 rated</span>
              </div>
              <div className="h-4 w-px bg-border" aria-hidden="true" />
              <span className="text-sm text-muted-foreground">
                Trusted by SMBs across {data.city} and Hampton Roads
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Intro + local context */}
      <section className="border-b border-border py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <SectionHeading
                eyebrow={`IT Support in ${data.city}`}
                title={`Why ${data.city} businesses choose Crossguard`}
                align="left"
                className="max-w-none"
              />
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                {data.intro}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {data.localContext}
              </p>
            </div>

            {/* Industries */}
            <div className="rounded-2xl border border-border-strong bg-card p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Industries we serve in {data.city}
              </p>
              <ul className="mt-4 space-y-2">
                {data.industries.map((industry) => (
                  <li key={industry} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                      <svg
                        className="h-3 w-3 text-primary"
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 6l3 3 5-5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-foreground">{industry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we offer"
            title={`Managed IT & cybersecurity for ${data.city} businesses`}
            description="Every plan includes IT support and security together — not sold separately. One team, one monthly rate, one point of contact."
          />

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, name, desc }) => (
              <div
                key={name}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-foreground">{name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button href="/services" variant="ghost" size="md">
              View all services
            </Button>
          </div>
        </Container>
      </section>

      {/* Mid-page CTA */}
      <CTASection
        title={`Ready to protect your ${data.city} business?`}
        description="Get a free IT risk assessment — we'll review your current setup and flag real security gaps, in plain English, with no obligation."
        primaryLabel="Start Your Free Assessment"
        secondaryLabel="Talk to Our Team"
      />

      {/* FAQ */}
      <section className="border-t border-border py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <SectionHeading
                eyebrow="FAQ"
                title={`Common questions from ${data.city} businesses`}
                align="left"
                className="max-w-none"
              />
              <p className="mt-4 text-sm text-muted-foreground">
                Have a question not answered here?{" "}
                <a href="/contact" className="font-semibold text-primary hover:underline">
                  Get in touch
                </a>{" "}
                and we&apos;ll walk you through it.
              </p>
            </div>
            <div className="lg:col-span-2">
              <FAQAccordion items={data.faqs} />
            </div>
          </div>
        </Container>
      </section>

      {/* Nearby areas */}
      {data.nearbyAreas.length > 0 && (
        <section className="border-t border-border py-12">
          <Container>
            <p className="text-center text-sm text-muted-foreground">
              We also serve businesses in{" "}
              {data.nearbyAreas.map((area, i) => (
                <span key={area}>
                  {i > 0 && (i === data.nearbyAreas.length - 1 ? " and " : ", ")}
                  <span className="font-medium text-foreground">{area}</span>
                </span>
              ))}
              {" "}and throughout Hampton Roads.
            </p>
          </Container>
        </section>
      )}

      {/* Final CTA */}
      <div className="pb-20 sm:pb-28">
        <CTASection
          title={`${data.city}'s small businesses deserve better IT`}
          description="Stop stitching together fixes after something breaks. Get proactive managed IT and 24/7 security — from a team that actually picks up the phone."
        />
      </div>
    </>
  );
}
