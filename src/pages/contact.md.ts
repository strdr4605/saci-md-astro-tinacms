// The Markdown twin of /contact/. The same facts as the HTML page.

import type { APIRoute } from "astro";
import {
  MINIMUM_ORDER,
  ORDER_STEPS,
  PHONE_CHECKLIST,
  PRICE_POLICY,
  contactMarkdownLines,
} from "../components/content/company-text";
import { COMPANY } from "../lib/company";

export const prerender = true;

export const GET: APIRoute = async () => {
  return new Response(buildContactMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

const buildContactMarkdown = (): string => {
  const lines = [
    `# Contact — ${COMPANY.legalName} în Chișinău`,
    "",
    "Comenzile se fac la telefon.",
    "",
    "## Date de contact",
    "",
    ...contactMarkdownLines(),
    ...(MINIMUM_ORDER ? [`- Comanda minimă: ${MINIMUM_ORDER}`] : []),
    "",
    "## Cum comandați",
    "",
    ...ORDER_STEPS.map((step, index) => `${index + 1}. **${step.title}.** ${step.text}`),
    "",
    "## Ce spuneți la telefon",
    "",
    ...PHONE_CHECKLIST.map((item) => `- **${item.title}:** ${item.text}`),
    "",
    "## Preț",
    "",
    PRICE_POLICY,
    "",
    "## Pagini",
    "",
    `- Contact: ${COMPANY.siteUrl}/contact/`,
    `- Despre noi: ${COMPANY.siteUrl}/despre-noi/`,
    "",
  ];

  return lines.join("\n");
};
