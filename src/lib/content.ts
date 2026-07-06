export type PricingComparisonRow = {
  feature: string;
  guard: boolean;
  fortify: boolean;
  command: boolean;
};

export const PRICING_COMPARISON: PricingComparisonRow[] = [
  { feature: "24/7 System Monitoring & Alerting", guard: true, fortify: true, command: true },
  {
    feature: "User Management (M365 Identity, Access and Security)",
    guard: true,
    fortify: true,
    command: true,
  },
  { feature: "Managed EDR — 24/7 SOC Partner", guard: true, fortify: true, command: true },
  {
    feature: "Monthly Proactive Maintenance & Patching",
    guard: true,
    fortify: true,
    command: true,
  },
  { feature: "MFA Implementation & Enforcement", guard: true, fortify: true, command: true },
  {
    feature: "Security Hardening & Policy Enforcement",
    guard: false,
    fortify: true,
    command: true,
  },
  { feature: "Device & User Risk Monitoring", guard: false, fortify: true, command: true },
  { feature: "Bi-Annual Security Reports", guard: false, fortify: true, command: true },
  { feature: "Higher Priority Response Times", guard: false, fortify: true, command: true },
  {
    feature: "Compliance Alignment (HIPAA, CMMC, PCI-DSS)",
    guard: false,
    fortify: false,
    command: true,
  },
  {
    feature: "Executive Security Reporting & Risk Insights",
    guard: false,
    fortify: false,
    command: true,
  },
  {
    feature: "vCISO-Level Guidance & Security Strategy",
    guard: false,
    fortify: false,
    command: true,
  },
  { feature: "Priority Incident Response", guard: false, fortify: false, command: true },
];

export type Tier = {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const TIERS: Tier[] = [
  {
    name: "Guard",
    price: "Per-user monthly",
    priceNote: "No long-term contract required",
    description:
      "Foundational security and management without compromise — ideal for SMBs seeking proactive IT management.",
    features: [
      "24/7 System Monitoring & Alerting",
      "User Management (M365 Identity, Access and Security)",
      "Managed EDR — 24/7 SOC Partner",
      "Monthly Proactive Maintenance & Patching",
      "MFA Implementation & Enforcement",
    ],
    cta: "Get Started",
  },
  {
    name: "Fortify",
    price: "Per-user monthly",
    priceNote: "Most popular for 10–50 user businesses",
    description:
      "Enhanced security and system hardening for businesses ready to strengthen their defenses.",
    features: [
      "Everything in Guard",
      "Security Hardening & Policy Enforcement",
      "Device & User Risk Monitoring",
      "Bi-Annual Security Reports",
      "Higher Priority Response Times",
    ],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Command",
    price: "Custom pricing",
    priceNote: "Contact us for enterprise and compliance needs",
    description:
      "Complete cybersecurity oversight and strategic IT management for organizations that require the highest level of protection, compliance, and operational confidence.",
    features: [
      "Everything in Fortify",
      "Compliance Alignment (HIPAA, CMMC, PCI-DSS)",
      "Executive Security Reporting & Risk Insights",
      "vCISO-Level Guidance & Security Strategy",
      "Priority Incident Response",
    ],
    cta: "Talk to Us",
  },
];

export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  definition: string;
  description: string;
  bullets: string[];
  icon: "shield" | "server" | "lock" | "phone" | "compass" | "chart";
};

export const SERVICES: Service[] = [
  {
    slug: "managed-it",
    name: "Managed IT Support",
    shortDescription:
      "Your outsourced IT department — proactive maintenance, help desk, and infrastructure management.",
    definition:
      "Managed IT support is the outsourced management of a company's day-to-day technology — monitoring, maintenance, and help desk — handled by a third-party provider instead of an in-house team.",
    description:
      "Stop firefighting IT issues. Our managed IT support keeps your systems patched, monitored, and running, with a real help desk your team can actually reach when something breaks.",
    bullets: [
      "24/7 system monitoring and alerting",
      "Unlimited remote & on-site help desk support",
      "Patch management and proactive maintenance",
      "Microsoft 365 / Google Workspace administration",
      "Vendor management — we deal with your software vendors",
      "Network, server, and endpoint management",
    ],
    icon: "server",
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity & Managed EDR",
    shortDescription:
      "24/7 threat detection and response backed by a dedicated SOC partner.",
    definition:
      "Managed EDR (endpoint detection and response) is a security service that continuously monitors devices for suspicious behavior and enables a security team to detect, investigate, and stop attacks in real time.",
    description:
      "Antivirus alone isn't a defense strategy. We deploy managed endpoint detection and response (EDR) monitored by a 24/7 Security Operations Center, so threats get caught and contained before they become incidents.",
    bullets: [
      "Managed EDR with 24/7 SOC monitoring",
      "MFA implementation and enforcement",
      "Email security and phishing protection",
      "Security awareness training for staff",
      "Device and user risk monitoring",
      "Incident response and containment",
    ],
    icon: "shield",
  },
  {
    slug: "compliance",
    name: "Compliance Alignment",
    shortDescription:
      "HIPAA, CMMC, PCI-DSS, and cyber-insurance readiness — without the guesswork.",
    definition:
      "Compliance alignment is the process of mapping your IT environment and security policies to the specific requirements of frameworks like HIPAA, CMMC, or PCI-DSS.",
    description:
      "Regulators and cyber-insurance carriers expect documented controls. We map your environment to the frameworks that matter to your industry and keep you audit-ready year-round.",
    bullets: [
      "Gap assessments against HIPAA, CMMC, PCI-DSS",
      "Policy and documentation development",
      "Cyber-insurance application support",
      "Audit preparation and evidence collection",
      "Ongoing compliance monitoring",
    ],
    icon: "lock",
  },
  {
    slug: "voip",
    name: "Business VoIP",
    shortDescription:
      "Fully managed, crystal-clear phone systems tailored for your team.",
    definition:
      "VoIP (Voice over Internet Protocol) is a phone system that carries calls over the internet instead of traditional phone lines, enabling features like mobile apps, auto-attendants, and call routing.",
    description:
      "Ditch the legacy phone system. Our managed VoIP gives your team enterprise call quality, mobile apps, and simple admin controls — all supported by the same team that manages your IT.",
    bullets: [
      "Crystal-clear HD calling",
      "Mobile and desktop apps included",
      "Auto-attendants, call routing, and voicemail-to-email",
      "Simple, predictable per-user pricing",
      "Managed and supported alongside your IT",
    ],
    icon: "phone",
  },
  {
    slug: "vciso",
    name: "vCISO & Security Strategy",
    shortDescription:
      "Executive-level security guidance without the executive-level salary.",
    definition:
      "A vCISO (virtual Chief Information Security Officer) is an outsourced security executive who provides strategic risk guidance, budget planning, and executive reporting without the cost of a full-time hire.",
    description:
      "Get strategic, board-ready security guidance from a virtual Chief Information Security Officer — risk roadmaps, budget planning, and executive reporting included.",
    bullets: [
      "Quarterly security roadmap and risk review",
      "Executive and board-level reporting",
      "Vendor and cyber-insurance risk review",
      "Incident response planning",
      "Budget planning aligned to real risk",
    ],
    icon: "compass",
  },
  {
    slug: "cloud",
    name: "Cloud & Backup",
    shortDescription:
      "Cloud infrastructure and business continuity so downtime doesn't cost you.",
    definition:
      "Cloud and backup services combine cloud infrastructure management with automated data backup and disaster recovery, so your business can keep running through an outage or data loss event.",
    description:
      "From cloud migrations to backup and disaster recovery, we make sure your data is protected and your business can keep running no matter what happens.",
    bullets: [
      "Cloud migration and management",
      "Automated backup and disaster recovery",
      "Business continuity planning",
      "Ransomware-resilient backup architecture",
    ],
    icon: "chart",
  },
];

export type OnboardingStep = {
  dayRange: string;
  title: string;
  description: string;
};

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    dayRange: "Day 1",
    title: "Intro",
    description:
      "We start with a quick call to learn your goals, your environment, and how your business actually runs day to day.",
  },
  {
    dayRange: "Days 2–5",
    title: "Discovery",
    description:
      "We dig into your systems and run a full IT risk assessment, so we know exactly what's working and what isn't before we recommend anything.",
  },
  {
    dayRange: "Days 6–8",
    title: "Paperwork",
    description:
      "Based on what we find, we build a proposal and service plan tailored to your business. Once you give the go-ahead, we handle the paperwork and get you set up in our systems — without adding to your plate.",
  },
  {
    dayRange: "Days 8–20",
    title: "Implement",
    description:
      "This is where we get hands-on. Our team secures and configures everything — computers, phones, and everything in between — at a deliberate pace, not a rushed one. We make time for your key people directly, so nothing slips through during the handoff.",
  },
  {
    dayRange: "Day 20+",
    title: "Results",
    description:
      "Onboarding's behind you, and a frustration-free IT experience is ahead. From here, we're not just a vendor — we're watching your tech roadmap and handling whatever comes next, together.",
  },
];

export const CORE_VALUES = [
  {
    title: "Integrity",
    description:
      "We operate with transparency, accountability, and honesty in every recommendation, action, and decision we make on your behalf.",
  },
  {
    title: "Sustainability",
    description:
      "We build solutions designed for long-term stability, scalability, and measurable value, not short-term fixes.",
  },
  {
    title: "Customer-Centric",
    description:
      "Every strategy, solution, and recommendation is aligned with your business goals, ensuring technology serves your success, not the other way around.",
  },
  {
    title: "Wisdom-Driven",
    description:
      "We make thoughtful, strategic decisions grounded in experience and sound judgment to protect your business and guide sustainable growth.",
  },
];

export const STATS = [
  { value: "24/7", label: "Monitoring & SOC coverage" },
  { value: "99.9%", label: "Uptime SLA commitment" },
  { value: "<15 min", label: "Critical response time SLA" },
];

export type FAQ = { question: string; answer: string };

export const HOME_FAQS: FAQ[] = [
  {
    question: "How is Crossguard Cyber different from a typical IT company?",
    answer:
      "Most IT companies focus on keeping the lights on. We're security-first: every plan includes managed EDR with 24/7 SOC monitoring, not just help desk support. IT and cybersecurity are managed together, by one team, so nothing falls through the cracks.",
  },
  {
    question: "We're a small business — is managed IT even worth it for us?",
    answer:
      "Small businesses are the most targeted, least protected segment for cyberattacks. Our Guard tier is built specifically for SMBs that need real protection without enterprise pricing or long-term contracts.",
  },
  {
    question: "What happens during the free IT assessment?",
    answer:
      "We review your current infrastructure, security posture, and risk exposure, then walk you through a clear, jargon-free report showing what's working, what's exposed, and what it would take to fix it — no obligation.",
  },
  {
    question: "Can you work alongside our existing IT staff?",
    answer:
      "Yes. If you have an internal IT person or team, we act as a force multiplier — handling 24/7 monitoring, security operations, and compliance so your internal team can focus on strategic projects instead of tickets.",
  },
  {
    question: "Do you support businesses that aren't local to you?",
    answer:
      "Yes, the majority of our stack is remote-first: monitoring, patching, help desk, and security operations are all delivered remotely, with on-site visits available when needed.",
  },
];

export const DIFFERENTIATORS = [
  {
    title: "Security-first, not security-added",
    description:
      "Every plan — even our entry tier — includes managed EDR with 24/7 SOC monitoring. Security isn't an upsell here, it's the foundation.",
    icon: "shield",
  },
  {
    title: "Real humans, fast response",
    description:
      "No offshore ticket queues. Your team talks to a dedicated engineer who knows your environment, with priority response times built into every tier.",
    icon: "bolt",
  },
  {
    title: "Compliance without the consultants",
    description:
      "HIPAA, CMMC, and PCI-DSS alignment is built into how we manage your environment — not a separate, expensive engagement.",
    icon: "lock",
  },
  {
    title: "Transparent, per-user pricing",
    description:
      "No long-term contracts on our core plans, no surprise line items. You know exactly what you're paying for and why.",
    icon: "chart",
  },
];
