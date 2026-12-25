// Single source for the company facts: name, phone, address, hours.
// The shell (Layout, Header, Footer), the shared components and the JSON-LD
// read this file. Do not write these facts in a page.
// This file has no Astro import. A script can import it.

// ---------------------------------------------------------------- facts
// Facts that the site already published before the redesign.

export const COMPANY = {
  name: "Sim Construct Grup",
  legalName: "Sim Construct Grup S.R.L.",
  brand: "saci.md",
  siteUrl: "https://saci.md",

  // Phone: the text for people, the text for schema.org, the link.
  phoneDisplay: "069 149 730",
  phoneInternational: "+373 69 149 730",
  telHref: "tel:+37369149730",

  // Address: the short text for the page and the parts for schema.org.
  address: "str. Nicolae Dimo 17/1, Chișinău",
  streetAddress: "str. Nicolae Dimo 17/1",
  city: "Chișinău",
  country: "Republica Moldova",
  countryCode: "MD",

  // Map: the link opens Google Maps, the embed URL is for the iframe.
  mapUrl: "https://maps.app.goo.gl/GAWu84AruE7GSy628",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5438.021915084793!2d28.869098814242484!3d47.04001579043234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xde26909136657ead!2sSIM+CONSTRUCT+GRUP+SRL!5e0!3m2!1sen!2s!4v1499956783787",
} as const;

// ---------------------------------------------------------------- assumptions
// Facts that the owner did not confirm yet.
// The UI must hide a fact when its value is null or an empty array.

export interface OpeningHours {
  // schema.org day names, for openingHoursSpecification.
  days: string[];
  opens: string;
  closes: string;
  // The text that the visitor reads.
  label: string;
}

export interface MessagingApp {
  // Example: { name: "WhatsApp", href: "https://wa.me/37369149730" }
  name: string;
  href: string;
}

export const ASSUMPTIONS = {
  // ASSUMPTION: confirm with owner
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
    label: "Luni–Vineri, 09:00–18:00",
  } as OpeningHours | null,

  // ASSUMPTION: confirm with owner
  pricesIncludeVat: true,

  // ASSUMPTION: confirm with owner
  dimensionsNote:
    "Dimensiunile sunt lățime × lungime, în centimetri. La big bags: lățime × lungime × înălțime.",

  // ASSUMPTION: confirm with owner
  delivery:
    "Livrare în Chișinău și în Republica Moldova; costul și termenul se stabilesc la telefon.",

  // ASSUMPTION: confirm with owner
  // No minimum order is stated. Set a text here to show one.
  minimumOrder: null as string | null,

  // ASSUMPTION: confirm with owner
  // Empty until the owner gives the WhatsApp, Viber or Telegram links.
  messagingApps: [] as MessagingApp[],

  // ASSUMPTION: confirm with owner
  // Social and business profile URLs, for schema.org sameAs.
  sameAs: [] as string[],

  // ASSUMPTION: confirm with owner
  email: null as string | null,

  // ASSUMPTION: confirm with owner
  idno: null as string | null,
};

// ---------------------------------------------------------------- helpers

// The opening hours in schema.org form. Empty array when the hours are unknown.
export const openingHoursSpecification = () => {
  const hours = ASSUMPTIONS.openingHours;

  if (!hours) return [];

  return [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hours.days,
      opens: hours.opens,
      closes: hours.closes,
    },
  ];
};
