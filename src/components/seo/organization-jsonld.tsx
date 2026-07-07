import { SITE_NAME, SITE_URL, BUSINESS, SOCIAL_LINKS, AUTHORS } from "@/lib/site";

export default function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/Crossguard_Logo.svg`,
    image: `${SITE_URL}/images/logo/shield-icon-square.png`,
    description:
      "Managed IT support and cybersecurity services for small and mid-sized businesses, including 24/7 monitoring, managed EDR, compliance alignment, and vCISO guidance.",
    telephone: BUSINESS.phoneHref,
    email: BUSINESS.email,
    areaServed: BUSINESS.serviceStates.map((state) => ({
      "@type": "State",
      name: state,
    })),
    priceRange: "$$",
    founder: Object.entries(AUTHORS).map(([name, info]) => ({
      "@type": "Person",
      name,
      jobTitle: info.role,
      url: `${SITE_URL}${info.profileHref}`,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.phoneHref,
      email: BUSINESS.email,
      contactType: "customer service",
      areaServed: BUSINESS.serviceStates,
      availableLanguage: ["English"],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.facebook],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
