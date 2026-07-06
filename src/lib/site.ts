export const SITE_NAME = "Crossguard Cyber";
export const SITE_URL = "https://www.crossguardcyber.com";
export const SITE_TAGLINE = "Managed IT and cybersecurity, built for SMBs.";

export const BUSINESS = {
  phoneDisplay: "(757) 586-1776",
  phoneHref: "+17575861776",
  email: "info@crossguardcyber.com",
  addressLine:
    "On-site support across Virginia, North Carolina, South Carolina, Maryland, West Virginia & Washington D.C. — remote support available nationwide.",
  serviceStates: [
    "Virginia",
    "North Carolina",
    "South Carolina",
    "Maryland",
    "West Virginia",
    "Washington D.C.",
  ],
  hoursLine: "Monday – Saturday, 8 AM – 5 PM",
  hoursOnCall: "On-Call 24/7 for emergencies",
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/crossguard-cyber/",
  facebook: "https://www.facebook.com/profile.php?id=61587348163747",
};

export const DEFAULT_AUTHOR = "Spencer Heath";

export const AUTHORS: Record<string, { role: string; profileHref: string }> = {
  "Spencer Heath": {
    role: "Co-Founder & Chief Technology Officer",
    profileHref: "/about#spencer-heath",
  },
  "Alec Swartz": { role: "CEO, Founding Partner", profileHref: "/about#alec-swartz" },
};

export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/assessment", label: "Free Assessment" },
];

export const FOOTER_SERVICE_LINKS = [
  { href: "/services#managed-it", label: "Managed IT Support" },
  { href: "/services#cybersecurity", label: "Cybersecurity & Managed EDR" },
  { href: "/services#compliance", label: "Compliance Alignment" },
  { href: "/services#voip", label: "Business VoIP" },
  { href: "/services#vciso", label: "vCISO & Security Strategy" },
];

export const FOOTER_COMPANY_LINKS = [
  { href: "/about", label: "About Crossguard" },
  { href: "/resources", label: "Resources" },
  { href: "/assessment", label: "Free IT Assessment" },
  { href: "/contact", label: "Contact Us" },
];
