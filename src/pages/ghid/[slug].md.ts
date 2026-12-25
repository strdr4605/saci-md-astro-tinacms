// The Markdown twin of the guide /ghid/cum-alegi-sacii-pentru-legume/.
// It gives the same facts as the HTML page, from the same data.

import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { SITE_URL, productPath } from "../../lib/categories";
import {
  GUIDE_AUTHOR,
  GUIDE_DATE_PUBLISHED,
  GUIDE_FAQ,
  GUIDE_H1,
  GUIDE_LEAD,
  GUIDE_PRODUCT_SLUGS,
  GUIDE_SECTIONS,
  GUIDE_SLUG,
  GUIDE_TABLE_AFTER,
  LEGUME_CATEGORY_LINKS,
  LEGUME_H1,
  LEGUME_PATH,
  assertCapacityClaims,
  guideSizeRows,
  sackFactLine,
  type GuideSection,
  type SackFacts,
} from "../../lib/legume";
import { contactMarkdownLines } from "../../components/content/company-text";

export const prerender = true;

export const getStaticPaths = (async () => {
  return [{ params: { slug: GUIDE_SLUG } }];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async () => {
  const allProducts = await getCollection("products");
  const allFacts = allProducts.map((product) => product.data);

  assertCapacityClaims(allFacts);

  const products = allProducts
    .filter((product) => GUIDE_PRODUCT_SLUGS.includes(product.data.slug))
    .sort(
      (a, b) =>
        GUIDE_PRODUCT_SLUGS.indexOf(a.data.slug) -
        GUIDE_PRODUCT_SLUGS.indexOf(b.data.slug),
    );

  const lines = [
    `# ${GUIDE_H1}`,
    "",
    `${GUIDE_AUTHOR} · ${GUIDE_DATE_PUBLISHED}`,
    "",
    ...GUIDE_LEAD.flatMap((paragraph) => [paragraph, ""]),
    ...GUIDE_SECTIONS.flatMap((section) => [
      ...sectionLines(section),
      ...(section.id === GUIDE_TABLE_AFTER ? sizeTableLines(allFacts) : []),
    ]),
    "## Sacii din ghid, cu link la pagina produsului",
    "",
    ...products.map(
      (product) =>
        `- [${product.data.name}](${SITE_URL}${productPath(product.data.slug)}) — ${sackFactLine(product.data)}`,
    ),
    "",
    "## Categoriile de saci de pe site",
    "",
    ...LEGUME_CATEGORY_LINKS.map(
      (link) => `- [${link.title}](${SITE_URL}${link.href}) — ${link.text}`,
    ),
    `- [${LEGUME_H1}](${SITE_URL}${LEGUME_PATH}) — toți sacii pentru legume din catalog`,
    "",
    "## Întrebări frecvente",
    "",
    ...GUIDE_FAQ.flatMap((entry) => [`### ${entry.question}`, "", entry.answer, ""]),
    "## Contact și livrare în Chișinău",
    "",
    ...contactMarkdownLines(),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

// One section: the heading, the direct answer in bold, the paragraphs.
const sectionLines = (section: GuideSection): string[] => [
  `## ${section.heading}`,
  "",
  ...(section.answer ? [`**Răspuns scurt:** ${section.answer}`, ""] : []),
  ...section.paragraphs.flatMap((paragraph) => [paragraph, ""]),
];

const sizeTableLines = (products: SackFacts[]): string[] => [
  "## Mărimile sacilor și capacitatea lor",
  "",
  "| Mărime | Tip | Capacitate | Pentru ce produs |",
  "| --- | --- | --- | --- |",
  ...guideSizeRows(products).map(
    (row) =>
      `| [${row.size}](${SITE_URL}${productPath(row.slug)}) | ${row.type} | ${row.capacity} | ${row.use} |`,
  ),
  "",
];
