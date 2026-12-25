import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { COMPANY } from "../../lib/company";
import { SITE_URL, categoryFeedUrls, productPath } from "../../lib/categories";
import { GUIDE_H1, GUIDE_PATH, LEGUME_H1, LEGUME_PATH } from "../../lib/legume";
import { WHOLESALE_NOTE, formatPrice } from "../../lib/pricing";

export const prerender = true;

const SITE = SITE_URL;

// URN-safe identifier: ASCII, lowercase, dashes only
const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// The search phrases of each category. The key is the `name` of the category
// in content/categories/. A category that is not here gets its own name.
const queries: Record<string, string[]> = {
  Polipropilenă: [
    "saci albi din polipropilenă",
    "saci pentru zahăr și făină",
    "saci rafie 50x80",
  ],
  Polietilenă: [
    "saci de polietilenă pentru gunoi",
    "folie pentru materiale de construcții",
    "saci PE 50x80",
  ],
  Plasă: [
    "saci plasă pentru fructe și legume",
    "rașchel 30x34",
    "saci mesh pentru cireșe",
  ],
  "Big bags": [
    "big bags FIBC",
    "saci jumbo 90x90x110",
    "containere flexibile pentru cereale",
  ],
  "Plasă tubulară și stretch": [
    "plasă tubulară pentru ambalare",
    "stretch film pentru paletizare",
    "folie de împachetat palete",
  ],
};

export const GET: APIRoute = async () => {
  const products = await getCollection("products");
  const categories = await getCollection("categories");

  // A category without products is not in the catalog.
  const usedCategories = categories.filter((category) =>
    products.some((product) => product.data.categoryPath === category.filePath),
  );

  const categoryEntries = usedCategories.map((category) => ({
    identifier: `urn:air:saci.md:category:${slugify(category.data.name)}`,
    displayName: `${category.data.name} — catalog saci.md`,
    type: "text/html",
    url: categoryFeedUrls(category.filePath ?? "", category.data.name).url,
    representativeQueries: queries[category.data.name] ?? [
      category.data.name.toLowerCase(),
    ],
  }));

  const productEntries = products.map((product) => ({
    identifier: `urn:air:saci.md:product:${slugify(product.data.slug)}`,
    displayName: product.data.name,
    type: "text/html",
    url: `${SITE}${productPath(product.data.slug)}`,
    representativeQueries: [
      product.data.name.toLowerCase(),
      `${product.data.name.toLowerCase()} preț`,
      `specificații ${product.data.name.toLowerCase()}`,
    ],
    price: product.data.price ? product.data.price / 100 : null,
    priceFormatted: product.data.price
      ? formatPrice(product.data.price, product.data.unit)
      : null,
    currency: "MDL",
    unit: product.data.unit || "buc",
    wholesaleNote: WHOLESALE_NOTE,
  }));

  const catalog = {
    specVersion: "1.0",
    host: {
      displayName: `${COMPANY.legalName} (${COMPANY.brand})`,
      identifier: "did:web:saci.md",
    },
    entries: [
      {
        identifier: "urn:air:saci.md:resource:llms-txt",
        displayName: "Catalog saci.md pentru agenți AI",
        type: "text/plain",
        url: `${SITE}/llms.txt`,
        representativeQueries: [
          "ce vinde saci.md",
          "catalog saci Moldova",
          "contact Sim Construct Grup",
        ],
      },
      {
        identifier: "urn:air:saci.md:resource:catalog-markdown",
        displayName: "Catalog saci.md în Markdown",
        type: "text/markdown",
        url: `${SITE}/index.md`,
        representativeQueries: [
          "catalog saci.md în markdown",
          "lista produselor cu dimensiuni",
        ],
      },
      {
        identifier: "urn:air:saci.md:resource:agent-skills",
        displayName: "Skills pentru agenți AI",
        type: "application/json",
        url: `${SITE}/.well-known/agent-skills/index.json`,
        representativeQueries: [
          "skills pentru agenți saci.md",
          "cum caut un sac potrivit",
        ],
      },
      {
        identifier: "urn:air:saci.md:page:saci-pentru-legume",
        displayName: `${LEGUME_H1} — saci.md`,
        type: "text/html",
        url: `${SITE}${LEGUME_PATH}`,
        representativeQueries: [
          "saci pentru legume Chișinău",
          "saci pentru cartofi, ceapă și morcov",
          "de unde cumpăr saci pentru legume",
        ],
      },
      {
        identifier: "urn:air:saci.md:page:ghid-saci-pentru-legume",
        displayName: `${GUIDE_H1} — saci.md`,
        type: "text/html",
        url: `${SITE}${GUIDE_PATH}`,
        representativeQueries: [
          "cum aleg saci pentru legume",
          "ce mărime de sac aleg pentru legume",
        ],
      },
      {
        identifier: "urn:air:saci.md:page:contact",
        displayName: "Contact — saci.md",
        type: "text/html",
        url: `${SITE}/contact/`,
        representativeQueries: [
          "contact saci.md",
          "telefon și adresă depozit saci Chișinău",
        ],
      },
      ...categoryEntries,
      ...productEntries,
    ],
  };

  return new Response(JSON.stringify(catalog, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
};
