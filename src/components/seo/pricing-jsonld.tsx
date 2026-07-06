import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TIERS } from "@/lib/content";

export default function PricingJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${SITE_NAME} Managed IT & Cybersecurity Plans`,
    url: `${SITE_URL}/services`,
    itemListElement: TIERS.map((tier, index) => ({
      "@type": "Offer",
      position: index + 1,
      name: tier.name,
      url: `${SITE_URL}/services#${tier.name.toLowerCase()}`,
      description: tier.description,
      itemOffered: {
        "@type": "Service",
        name: `${tier.name} — ${SITE_NAME}`,
        description: tier.description,
        provider: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
        areaServed: "US",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
