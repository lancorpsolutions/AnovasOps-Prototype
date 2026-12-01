// The single source of truth for who Anovas is, where it is, and where it works.
// Search engines and AI assistants trust a business more when these details match
// everywhere, so the structured data, llms.txt and page copy should all agree with this file.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anovasintegratedsystems.com";

export const COMPANY = {
  name: "Anovas Integrated Systems",
  legalName: "Anovas Integrated Systems LLC",
  email: "support@anovasintegratedsystems.com",
  city: "Little Rock",
  region: "AR",
  regionName: "Arkansas",
  /** Primary markets, in priority order. */
  primaryMarkets: ["Arkansas", "Oklahoma"],
} as const;

/** Official profiles. Add the Google Business Profile Maps URL here once it's confirmed. */
export const SAME_AS = [
  "https://www.linkedin.com/company/anovas-integrated-systems/",
  "https://www.facebook.com/LancorpDigitalSolutions",
  "https://www.instagram.com/anovasintegratedsystems/",
];

export const AREA_SERVED = [
  { "@type": "State", name: "Arkansas", containedInPlace: { "@type": "Country", name: "United States" } },
  { "@type": "State", name: "Oklahoma", containedInPlace: { "@type": "Country", name: "United States" } },
  { "@type": "Country", name: "United States" },
];

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: COMPANY.name,
  legalName: COMPANY.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/branding/ais-logo-full-transparent.png`,
  email: COMPANY.email,
  description:
    "Anovas Integrated Systems builds connected business systems for local and home service businesses: CRM and operations software (AnovasOS), missed-call text-back and follow-up automation (Anovas Autopilot), custom AI agents, software integration, and implementation services. Based in Little Rock, Arkansas, serving Arkansas, Oklahoma, and the United States.",
  address: {
    "@type": "PostalAddress",
    addressLocality: COMPANY.city,
    addressRegion: COMPANY.region,
    addressCountry: "US",
  },
  areaServed: AREA_SERVED,
  sameAs: SAME_AS,
  knowsAbout: [
    "Business process automation",
    "AI implementation for small businesses",
    "AI agents",
    "Missed-call text-back",
    "Lead follow-up automation",
    "CRM implementation",
    "Software integration",
    "Field service management",
    "HVAC, plumbing, electrical, roofing, landscaping, and pest control businesses",
  ],
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "SoftwareApplication", name: "AnovasOS", url: `${SITE_URL}/services/anovasos` } },
    { "@type": "Offer", itemOffered: { "@type": "SoftwareApplication", name: "Anovas Autopilot", url: `${SITE_URL}/services/autopilot` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Agent Services", url: `${SITE_URL}/services/ai-agents` } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Software Integration", url: `${SITE_URL}/solutions/connect-business-software` } },
  ],
};

/** Serializes JSON-LD for a <script> tag, escaping `<` so content can't break out of it. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
