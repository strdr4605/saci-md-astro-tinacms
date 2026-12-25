// Text about the company for the content pages and their Markdown twins:
// how to order, delivery, pickup, hours, what to say on the phone.
// Each fact comes from src/lib/company.ts. Do not write a phone number,
// an address or the hours as a literal in this file.

import { ASSUMPTIONS, COMPANY } from "../../lib/company";

export const PHONE = COMPANY.phoneDisplay;

// The address with the country, for the fact lists.
export const FULL_ADDRESS = `${COMPANY.address}, ${COMPANY.country}`;

// null when the owner did not give the hours. The UI hides the fact then.
export const HOURS_LABEL: string | null = ASSUMPTIONS.openingHours?.label ?? null;

export const DELIVERY_TEXT: string | null = ASSUMPTIONS.delivery || null;

export const MINIMUM_ORDER: string | null = ASSUMPTIONS.minimumOrder;

export const PICKUP_TEXT = `Puteți ridica comanda de la depozitul din ${COMPANY.address}.`;

export const PRICE_POLICY = `Un produs fără preț afișat are mențiunea „Preț la cerere”. Aflați prețul la telefon, la ${PHONE}. Prețul angro se discută individual.`;

export type OrderStep = {
  title: string;
  text: string;
};

export const ORDER_STEPS: OrderStep[] = [
  {
    title: "Alegeți sacul",
    text: "Alegeți tipul de sac și mărimea din catalog. Dacă nu știți mărimea, spuneți la telefon ce produs și ce greutate puneți într-un sac.",
  },
  {
    title: "Sunați",
    text: `Sunați la ${PHONE}${HOURS_LABEL ? ` (${HOURS_LABEL})` : ""} și spuneți produsul, mărimea și cantitatea.`,
  },
  {
    title: "Confirmați prețul și stocul",
    text: "La telefon aflați prețul și stocul pentru comanda dumneavoastră.",
  },
  {
    title: "Ridicați comanda sau cereți livrarea",
    text: `Ridicați comanda de la depozitul din ${COMPANY.address} sau stabiliți livrarea la telefon.`,
  },
];

// What the buyer says on the phone.
export const PHONE_CHECKLIST: OrderStep[] = [
  {
    title: "Produsul",
    text: "tipul de sac: plasă, rafie (polipropilenă), polietilenă sau big bag",
  },
  {
    title: "Mărimea",
    text: "de exemplu 50x80 cm, sau greutatea pe care o puneți într-un sac",
  },
  {
    title: "Cantitatea",
    text: "numărul de bucăți sau de seturi",
  },
  {
    title: "Locul de livrare",
    text: "localitatea, sau spuneți că ridicați comanda de la depozit",
  },
];

// The contact facts as Markdown lines. The four twins end with this block.
export const contactMarkdownLines = (): string[] =>
  [
    COMPANY.legalName,
    `Telefon: ${COMPANY.phoneDisplay} (${COMPANY.phoneInternational})`,
    `Adresă: ${FULL_ADDRESS}`,
    HOURS_LABEL ? `Program: ${HOURS_LABEL}` : null,
    `Hartă: ${COMPANY.mapUrl}`,
    DELIVERY_TEXT,
    PICKUP_TEXT,
  ]
    .filter((line): line is string => Boolean(line))
    .map((line) => `- ${line}`);

// The page /despre-noi/ and its twin. Only facts that the old page had:
// what the company does, what the sacks are for, where the company is.
export const ABOUT_SUMMARY = `${COMPANY.legalName} produce și comercializează saci și ambalaje. Depozitul este la ${FULL_ADDRESS}. Telefonul este ${PHONE}.`;

export const ABOUT_PRODUCTS_TEXT =
  "Vindem saci și ambalaje pentru legume, cereale, făină, zahăr, gunoi și materiale de construcții, plus big bag-uri și alte ambalaje. Catalogul are patru categorii de saci.";
