// The Markdown twin of a category page, at /categorie/<slug>.md.
// It has the same facts as the page: answer, size table, advice, questions.

import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { ASSUMPTIONS } from "../../lib/company";
import {
  CATEGORY_PAGES,
  SITE_URL,
  categoryPagePath,
  type CategoryPage,
} from "../../lib/categories";
import {
  byProductName,
  compareTable,
  contactMarkdown,
  markdownTable,
  productMarkdownLine,
} from "../../lib/products";

export const prerender = true;

export const getStaticPaths = () =>
  CATEGORY_PAGES.map((page) => ({
    params: { slug: page.slug },
    props: { page },
  }));

export const GET: APIRoute = async ({ props }) => {
  const { page } = props as { page: CategoryPage };

  const products = (await getCollection("products"))
    .filter((product) => product.data.categoryPath === page.categoryPath)
    .sort(byProductName);

  const table = compareTable(products.map((product) => product.data));

  const lines = [
    `# ${page.h1}`,
    "",
    `Pagina: ${SITE_URL}${categoryPagePath(page.slug)}`,
    "",
    page.intro,
    "",
    "## Mărimi și capacitate",
    "",
    ...markdownTable(table),
    "",
    ...(ASSUMPTIONS.dimensionsNote ? [ASSUMPTIONS.dimensionsNote, ""] : []),
    "## Produse din această categorie",
    "",
    ...products.map((product) => productMarkdownLine(product.data)),
    "",
    "## Cum alegeți sacul potrivit",
    "",
    ...page.paragraphs.flatMap((paragraph) => [paragraph, ""]),
    ...faqSection(page),
    ...contactMarkdown(),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};

const faqSection = (page: CategoryPage): string[] =>
  page.faq.length > 0
    ? [
        "## Întrebări frecvente",
        "",
        ...page.faq.flatMap((entry) => [
          `### ${entry.question}`,
          "",
          entry.answer,
          "",
        ]),
      ]
    : [];
