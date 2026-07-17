import type { Metadata } from "next";
import { UserRound, Target, HeartHandshake, Eye } from "lucide-react";
import Container from "@/components/ui/container";
import Breadcrumb from "@/components/ui/breadcrumb";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-jsonld";
import SectionHeading from "@/components/ui/section-heading";
import Differentiators from "@/components/sections/differentiators";
import StatsBar from "@/components/sections/stats-bar";
import TrustBadges from "@/components/sections/trust-badges";
import CTASection from "@/components/sections/cta-section";
import Reveal from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Crossguard Cyber is a security-first managed service provider built to give small and mid-sized businesses enterprise-grade IT and cybersecurity.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Security first, always",
    description:
      "Every recommendation we make is filtered through one question: does this actually reduce your risk? Not upsells — real protection.",
    icon: Eye,
  },
  {
    title: "Plain-English communication",
    description:
      "You shouldn't need a computer science degree to understand your own IT environment. We explain what matters, in terms that make sense.",
    icon: HeartHandshake,
  },
  {
    title: "Outcomes over tickets",
    description:
      "We measure success by uptime, response time, and risk reduction — not by how many tickets we can close.",
    icon: Target,
  },
];

// TODO: swap in real headshots when ready — src/app/about/page.tsx team cards.
const TEAM = [
  {
    slug: "alec-swartz",
    name: "Alec Swartz",
    role: "Founder & Chief Executive Officer",
    bio: [
      "Alec Swartz is the Founder and Chief Executive Officer of Crossguard Cyber, where he leads the company's mission to bring enterprise-grade cybersecurity to the small and mid-sized businesses that power local industry. He built Crossguard around a straightforward belief: \"The organizations that keep our communities running deserve the same caliber of protection as the largest enterprises, delivered in a way that actually fits how they operate.\"",
      "Across the industry, Alec has seen the same pattern put local companies at risk — outdated defenses, unmonitored systems, and a false sense of security that leaves them exposed to threats they never see coming. Attackers no longer reserve their most serious tactics for large corporations, small and mid-sized businesses have become primary targets precisely because they're assumed to be unprotected. Crossguard exists to close that gap, giving local business an industry a partner that takes those threats as seriously as they deserve.",
      "That commitment is grounded in real technical expertise. As a GIAC Certified Forensic Analyst (GCFA) and an Offensive Security Certified Professional (OSCP), Alec understands both how attackers operate and how to stop them. He holds Crossguard Cyber to that same standard. Under his leadership, the company's Guard, Fortify, and Command service tiers pair genuine security expertise with the transparency and long-term partnership that local businesses can build on.",
    ],
  },
  {
    slug: "spencer-heath",
    name: "Spencer Heath",
    role: "Co-Founder & Chief Technology Officer",
    bio: [
      "Spencer Heath is the Co-Founder and Chief Technology Officer of Crossguard Cyber, where he leads the company's technical strategy and security operations. He brings eight years of experience in high stakes defensive cyber operations, giving him a depth of expertise that small and mid-sized businesses rarely have access to outside of large enterprises and government agencies.",
      "Spencer holds a GIAC Certified Forensic Analyst (GCFA) certification and is an Offensive Security Certified Professional (OSCP), a combination that reflects his well rounded command of both network defense and offensive security tactics.",
      "Spencer founded Crossguard Cyber to close a gap he saw across Hampton Roads and Northern North Carolina, where local businesses were often underserved by generic IT providers or priced out of real cybersecurity protection entirely. Under his leadership, Crossguard's Guard, Fortify, and Command service tiers deliver enterprise grade security built for businesses of every size.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ label: "About", href: "/about" }]} />
      <section className="bg-grid bg-glow border-b border-border py-20 sm:py-24">
        <Container>
          <Breadcrumb items={[{ label: "About" }]} className="mb-8" />
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              About Crossguard Cyber
            </span>
            <h1 className="text-balance mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              IT and cybersecurity, built for businesses that can&apos;t afford to get it wrong
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We are a local team of IT and cybersecurity professionals dedicated to securing
              and supporting businesses across Hampton Roads, VA and Northern NC. Our mission is
              to provide enterprise-grade protection with the personalized service of a local
              partner.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Meet our leadership"
            description="The founders behind Crossguard Cyber, committed to your business's security and success."
          />
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-2">
            {TEAM.map((member, index) => (
              <Reveal key={member.name} delay={index * 100}>
                <div
                  id={member.slug}
                  className="group scroll-mt-24 overflow-hidden rounded-2xl border border-border-strong bg-card transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)]"
                >
                  <div className="flex flex-col items-center gap-2 border-b border-border bg-background-alt py-10">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
                      <UserRound className="h-10 w-10" aria-hidden="true" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
                      Photo coming soon
                    </p>
                  </div>
                  <div className="p-7">
                    <p className="text-lg font-bold text-foreground">{member.name}</p>
                    <p className="mt-0.5 text-sm font-semibold text-primary">{member.role}</p>
                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                      {member.bio.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Our story"
                title="We saw too many SMBs get hit — and get sold the wrong fix"
                align="left"
                className="max-w-none"
                description="Time and again, we saw small businesses treated as an afterthought: slow help desks, security bolted on only after a breach, and IT vendors more focused on ticket volume than actual outcomes. Crossguard exists to flip that model — proactive, security-first management that scales with your business instead of outgrowing it."
              />
            </div>
            <div className="rounded-2xl border border-border-strong bg-card p-8">
              <StatsBar />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-20 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our values" title="What guides how we work" />
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 90}>
                <div className="group rounded-2xl border border-border-strong bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
                    <value.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why Crossguard"
            title="Why businesses choose to work with us"
          />
          <div className="mx-auto mt-14 max-w-4xl">
            <Differentiators />
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Certifications & alignment"
            title="Held to a higher standard"
            description="We align our internal practices and client engagements to recognized security and compliance frameworks."
          />
          <div className="mt-10">
            <TrustBadges />
          </div>
        </Container>
      </section>

      <div className="pb-20 sm:pb-28">
        <CTASection
          title="Want to see how we'd approach your environment?"
          description="Get a free IT risk assessment and meet the team that would be managing your infrastructure."
        />
      </div>
    </>
  );
}
