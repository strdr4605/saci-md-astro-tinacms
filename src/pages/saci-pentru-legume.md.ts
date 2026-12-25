// The Markdown twin of /saci-pentru-legume/.
// It gives the same facts as the HTML page, from the same data.

import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE_URL, productPath } from "../lib/categories";
import { formatPriceBlock } from "../lib/pricing";
import {
  GUIDE_H1,
  GUIDE_PATH,
  LEGUME_ANSWER,
  LEGUME_CATEGORY_LINKS,
  LEGUME_FAQ,
  LEGUME_H1,
  LEGUME_MATERIALS,
  LEGUME_PARAGRAPHS,
  LEGUME_PRODUCT_SLUGS,
  POTATO_ANSWER,
  POTATO_QUESTION,
  assertCapacityClaims,
  capacityText,
  sackFactLine,
  sizeLabel,
  weightRows,
  type SackFacts,
} from "../lib/legume";
import { ORDER_STEPS, contactMarkdownLines } from "../components/content/company-text";

export const prerender = true;

export const GET: APIRoute = async () => {
  const allProducts = await getCollection("products");
  const allFacts = allProducts.map((product) => product.data);

  assertCapacityClaims(allFacts);

  const products = allProducts
    .filter((product) => LEGUME_PRODUCT_SLUGS.includes(product.data.slug))
    .sort(
      (a, b) =>
        LEGUME_PRODUCT_SLUGS.indexOf(a.data.slug) -
        LEGUME_PRODUCT_SLUGS.indexOf(b.data.slug),
    );

  const lines = [
    `# ${LEGUME_H1}`,
    "",
    LEGUME_ANSWER,
    "",
    "## Ce sac alegeți după greutate",
    "",
    `**${POTATO_QUESTION}** ${POTATO_ANSWER}`,
    "",
    "| Greutate | Plasă | Rafie (polipropilenă) |",
    "| --- | --- | --- |",
    ...weightRows(allFacts).map(
      (row) => `| ${row.weightKg} kg | ${sackCell(row.mesh)} | ${sackCell(row.rafie)} |`,
    ),
    "",
    ...LEGUME_PARAGRAPHS.flatMap((paragraph) => [paragraph, ""]),
    `Ghid: [${GUIDE_H1}](${SITE_URL}${GUIDE_PATH})`,
    "",
    "## Saci pentru legume: mărimi și preț",
    "",
    ...products.map(
      (product) =>
        `- [${product.data.name}](${SITE_URL}${productPath(product.data.slug)}) — ${sackFactLine(product.data)} — ${formatPriceBlock(product.data.price, product.data.unit).split("\n").join(" — ")}`,
    ),
    "",
    "## Plasă, rafie sau polietilenă",
    "",
    "| Material | Aerisire | Capacitate | Când îl folosiți |",
    "| --- | --- | --- | --- |",
    ...LEGUME_MATERIALS.map(
      (material) =>
        `| [${material.name}](${SITE_URL}${material.href}) | ${material.air} | ${material.strength} | ${material.use} |`,
    ),
    "",
    ...LEGUME_MATERIALS.flatMap((material) => [material.paragraph, ""]),
    "## Cum comandați",
    "",
    ...ORDER_STEPS.map((step, index) => `${index + 1}. **${step.title}.** ${step.text}`),
    "",
    "## Întrebări frecvente",
    "",
    ...LEGUME_FAQ.flatMap((entry) => [`### ${entry.question}`, "", entry.answer, ""]),
    "## Mai multe tipuri de saci",
    "",
    ...LEGUME_CATEGORY_LINKS.map(
      (link) => `- [${link.title}](${SITE_URL}${link.href}) — ${link.text}`,
    ),
    "",
    "## Contact și livrare în Chișinău",
    "",
    ...contactMarkdownLines(),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

// One cell of the weight table: the size, the capacity and the link.
const sackCell = (sack: SackFacts | null): string =>
  sack
    ? `[${sizeLabel(sack.size)}](${SITE_URL}${productPath(sack.slug)}) (${capacityText(sack.capacityKg)})`
    : "–";
