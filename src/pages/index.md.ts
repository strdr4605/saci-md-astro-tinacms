// The Markdown twin of the home page, at /index.md.
// It gives the same facts and answers as the HTML page: both read
// components/home/content.ts and company.ts.

import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import {
  HOME_FAQ,
  HOME_FACTS,
  HOME_GUIDE_LINK,
  HOME_H1,
  HOME_LEAD,
  HOME_SUMMARY,
  ORDER_STEPS,
  USE_TILES,
  buildCatalog,
  buildWeightRows,
  countLabel,
  type CatalogProduct,
} from "../components/home/content";
import { SITE_URL, productPath } from "../lib/categories";
import { ASSUMPTIONS, COMPANY } from "../lib/company";
import { formatPriceBlock } from "../lib/pricing";
import { productChips } from "../lib/products";

export const prerender = true;

export const GET: APIRoute = async () => {
  const catalog = buildCatalog(
    await getCollection("products"),
    await getCollection("categories"),
  );

  const weightRows = buildWeightRows(catalog, productPath);

  const lines = [
    `# ${HOME_H1}`,
    "",
    HOME_LEAD,
    "",
    ...HOME_FACTS.map((fact) => `- ${fact.title}: ${fact.text}`),
    "",
    "## Ce puneți în sac?",
    "",
    ...USE_TILES.map(
      (tile) => `- ${tile.title}: ${tile.text} [${tile.linkLabel}](${absolute(tile.href)})`,
    ),
    "",
    "## Ce greutate puneți în sac?",
    "",
    ...weightRows.map(
      (row) =>
        `- ${row.label}: ${row.products
          .map((product) => `[${product.label}](${absolute(product.href)}) (${product.capacity})`)
          .join("; ")}`,
    ),
    "",
    ...(ASSUMPTIONS.dimensionsNote ? [ASSUMPTIONS.dimensionsNote, ""] : []),
    "## Catalog de saci",
    "",
    ...catalog.flatMap((group) => [
      `### ${group.pageHref ? `[${group.name}](${absolute(group.pageHref)})` : group.name} (${countLabel(group.products.length)})`,
      "",
      ...group.products.map(productLine),
      "",
    ]),
    "## Cum comandați",
    "",
    ...ORDER_STEPS.map((step, index) => `${index + 1}. ${step.title}. ${step.text}`),
    "",
    "## Saci în Chișinău: pe scurt",
    "",
    ...HOME_SUMMARY.map(
      (item) => `- ${item.text} [${item.link.label}](${absolute(item.link.href)})`,
    ),
    `- [${HOME_GUIDE_LINK.label}](${absolute(HOME_GUIDE_LINK.href)})`,
    "",
    "## Întrebări frecvente",
    "",
    ...HOME_FAQ.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Contact",
    "",
    COMPANY.legalName,
    `Telefon: ${COMPANY.phoneDisplay} (${COMPANY.phoneInternational})`,
    `Adresă: ${COMPANY.address}, ${COMPANY.country}`,
    ...(ASSUMPTIONS.openingHours ? [`Program: ${ASSUMPTIONS.openingHours.label}`] : []),
    `Hartă: ${COMPANY.mapUrl}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

// One product: the link, the size and capacity, the price, the stock.
const productLine = (product: CatalogProduct): string =>
  [
    `- [${product.name}](${absolute(productPath(product.slug))})`,
    ...productChips(product),
    formatPriceBlock(product.price, product.unit).split("\n")[0],
    ...(product.outOfStock ? ["Stoc temporar epuizat"] : []),
  ].join(" — ");

// A path of the site becomes a full URL. Other links stay as they are.
const absolute = (href: string): string => {
  if (href.startsWith("#")) return `${SITE_URL}/${href}`;

  return href.startsWith("/") ? `${SITE_URL}${href}` : href;
};
