// The Markdown twin of /despre-noi/. The same facts as the HTML page.

import type { APIRoute } from "astro";
import {
  ABOUT_PRODUCTS_TEXT,
  ABOUT_SUMMARY,
  PRICE_POLICY,
  contactMarkdownLines,
} from "../components/content/company-text";
import { COMPANY } from "../lib/company";
import { LEGUME_CATEGORY_LINKS, LEGUME_H1, LEGUME_PATH } from "../lib/legume";

export const prerender = true;

export const GET: APIRoute = async () => {
  return new Response(buildDespreNoiMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

const buildDespreNoiMarkdown = (): string => {
  const lines = [
    `# Despre noi — ${COMPANY.legalName} în Chișinău`,
    "",
    ABOUT_SUMMARY,
    "",
    "## Ce vindem",
    "",
    ABOUT_PRODUCTS_TEXT,
    "",
    ...LEGUME_CATEGORY_LINKS.map(
      (link) => `- [${link.title}](${COMPANY.siteUrl}${link.href}) — ${link.text}`,
    ),
    `- [${LEGUME_H1}](${COMPANY.siteUrl}${LEGUME_PATH})`,
    "",
    "## Cum lucrăm",
    "",
    "Comenzile se fac la telefon. Spuneți produsul, mărimea și cantitatea.",
    "",
    PRICE_POLICY,
    "",
    "## Adresă, telefon și livrare",
    "",
    ...contactMarkdownLines(),
    "",
    "## Pagini",
    "",
    `- Despre noi: ${COMPANY.siteUrl}/despre-noi/`,
    `- Contact: ${COMPANY.siteUrl}/contact/`,
    "",
  ];

  return lines.join("\n");
};
