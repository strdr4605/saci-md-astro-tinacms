// Deterministic SEO checks on the built site.
// Run with: npm run check:seo (needs `npm run build` first).
//
// The EXPECTATIONS block below is the contract. Each task in
// docs/seo/PLAN-saci-pentru-legume.md adds its own rules here in the same
// commit as the feature. Never delete or weaken a rule to make a check pass.

import { readFile, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = new URL("../", import.meta.url);
const distDir = fileURLToPath(new URL("dist/", root));
const SITE = "https://saci.md";

// ---------------------------------------------------------------- contract

// Routes that skip the universal rules. Keep this set empty if you can.
const EXEMPT = new Set();

// T6: pages that stay online but must not be indexed. Each one must exist in
// dist/, carry a robots noindex meta tag, and stay out of the sitemap.
// /old/ is a leftover duplicate of the old site.
const NOINDEX = new Set(["/old/"]);

// T7: image weight budget. Raster images only. SVG stays vector, so its size
// is not a page weight.
const IMAGE_SIZE_MAX = 250 * 1024;
const PNG_SIZE_MAX = 100 * 1024;
const RASTER_IMAGE = /\.(png|jpe?g|webp|gif|avif)$/i;

// T7: files owned by other tasks. Their size budget is not decided here.
// plasa_tubulara.jpg is loaded by content/products/Plasa-tubulara.md.
// simconstructgrup_poster.jpg is the source JPEG; the page loads the WebP.
// The only image above the budget: the photo of the tubular mesh bag. Its
// file belongs to the product front matter of the price task.
const IMAGE_SIZE_EXEMPT = new Set(["plasa_tubulara.jpg"]);

// Rules per route. Filled in by each task. Keys are site paths.
//   titleMentions     words that must appear in the <title>
//   descriptionMentions words that must appear in the meta description
//   h1Mentions        words that must appear in the <h1>
//   minWords          minimum count of words in the page text
//   jsonLdTypes       required @type values in the JSON-LD
//   links             paths that must appear as internal links
//   minProseWords     minimum count of words inside <p> tags of <main>
//   productsOf        category file; the page must link to every product of
//                     it and hold an ItemList with exactly their URLs
//   navId             id of a <nav>; navLinks must be in it, navForbidden not
//   productSlugs      fixed list of product slugs; the page must link to every
//                     one of them and hold an ItemList with exactly their URLs
//   faqMin            minimum count of questions in the FAQPage node; every
//                     question must also be visible in the page text
//   h2Min             minimum count of <h2> headings in the page
//   articleSchema     the page must hold an Article or BlogPosting node with a
//                     headline, a datePublished and the author
//   productLinks      product slugs the page must link to; the Markdown twin
//                     must link to them too
//   textMentions      words that must appear in the page text
//   twinMentions      words that must appear in the Markdown twin
//   descriptionMax    maximum count of characters in the meta description
//   localBusiness     facts that the LocalBusiness node must hold: telephone
//                     and streetAddress; the node also needs an area, a map
//                     and the address
//   markdownTwin      the page has a .md twin, an alternate link and a Link
//                     header rule for it
//   llmsTxt           the page URL must be in llms.txt
// Every route in EXPECTATIONS must be in the sitemap and in dist/.
const categoryPage = (h1Word, categoryFile) => ({
  titleMentions: ["Chișinău"],
  descriptionMentions: ["Chișinău"],
  h1Mentions: [h1Word, "Chișinău"],
  minWords: 120,
  minProseWords: 120,
  jsonLdTypes: ["CollectionPage", "ItemList"],
  productsOf: categoryFile,
  markdownTwin: true,
  llmsTxt: true,
  links: ["/saci-pentru-legume/"],
});

const EXPECTATIONS = {
  // T1: the landing page for "saci pentru legume".
  "/saci-pentru-legume/": {
    titleMentions: ["Chișinău"],
    descriptionMentions: ["Chișinău"],
    h1Mentions: ["saci pentru legume", "Chișinău"],
    minWords: 300,
    minProseWords: 300,
    jsonLdTypes: ["CollectionPage", "ItemList", "FAQPage"],
    productSlugs: [
      "saci-plasa-30x34",
      "saci-plasa-40x58",
      "saci-plasa-52x72",
      "sac-polipropilena-50x80",
      "sac-polipropilena-50x100",
    ],
    faqMin: 5,
    links: [
      "/categorie/polipropilena/",
      "/categorie/plasa/",
      "/categorie/polietilena/",
      "/categorie/big-bags/",
    ],
    textMentions: [
      "rafie",
      "polipropilenă",
      "plasă",
      "polietilenă",
      "cartofi",
      "ceapă",
      "morcov",
      "30x34",
      "40x58",
      "52x72",
      "50x80",
      "50x100",
      "Nicolae Dimo 17/1",
      "069 149 730",
      "livrare în Chișinău",
    ],
    twinMentions: [
      "Saci pentru legume în Chișinău",
      "Nicolae Dimo 17/1",
      "069 149 730",
    ],
    markdownTwin: true,
    llmsTxt: true,
  },
  // T8: the guide article "Cum alegi sacii pentru legume".
  "/ghid/cum-alegi-sacii-pentru-legume/": {
    titleMentions: ["Chișinău"],
    descriptionMentions: ["Chișinău"],
    h1Mentions: ["saci pentru legume", "Chișinău"],
    minWords: 700,
    minProseWords: 700,
    jsonLdTypes: ["Article", "FAQPage", "BreadcrumbList"],
    h2Min: 4,
    articleSchema: true,
    productLinks: [
      "saci-plasa-30x34",
      "saci-plasa-40x58",
      "saci-plasa-52x72",
      "sac-polipropilena-50x80",
      "sac-polipropilena-50x100",
    ],
    links: [
      "/saci-pentru-legume/",
      "/categorie/polipropilena/",
      "/categorie/plasa/",
      "/categorie/polietilena/",
      "/categorie/big-bags/",
    ],
    textMentions: [
      "rafie",
      "polipropilenă",
      "plasă",
      "polietilenă",
      "big bag",
      "cartofi",
      "ceapă",
      "morcov",
      "roșii",
      "30x34",
      "40x58",
      "52x72",
      "50x80",
      "50x100",
      "7 kg",
      "20 kg",
      "35 kg",
      "20–30 kg",
      "40 kg",
      "grosime",
      "angro",
      "Nicolae Dimo 17/1",
      "069 149 730",
      "livrare în Chișinău",
      "Moldova",
    ],
    twinMentions: [
      "Cum alegi saci pentru legume în Chișinău",
      "30x34",
      "40x58",
      "52x72",
      "50x80",
      "50x100",
      "Nicolae Dimo 17/1",
      "069 149 730",
    ],
    markdownTwin: true,
    llmsTxt: true,
  },
  // T2: product rules
  // T4: category pages and the home page navigation.
  "/categorie/polipropilena/": categoryPage(
    "polipropilenă",
    "content/categories/Polipropilena.md",
  ),
  "/categorie/plasa/": categoryPage("plasă", "content/categories/Plasa.md"),
  "/categorie/polietilena/": categoryPage(
    "polietilenă",
    "content/categories/Polietilena.md",
  ),
  "/categorie/big-bags/": categoryPage(
    "big bag",
    "content/categories/Big-bags.md",
  ),
  // T5: the local entity. The pages carry the company facts: the address,
  // the phone, the map and the delivery area.
  "/contact/": {
    titleMentions: ["Chișinău"],
    descriptionMentions: ["Chișinău"],
    h1Mentions: ["Contact", "Chișinău"],
    minWords: 120,
    minProseWords: 120,
    jsonLdTypes: ["ContactPage", "LocalBusiness", "BreadcrumbList"],
    localBusiness: {
      telephone: "+373 69 149 730",
      streetAddress: "str. Nicolae Dimo 17/1",
    },
    textMentions: [
      "Sim Construct Grup S.R.L.",
      "069 149 730",
      "Nicolae Dimo 17/1",
      "Chișinău",
      "Moldova",
    ],
    twinMentions: ["069 149 730", "Nicolae Dimo 17/1", "Chișinău"],
    markdownTwin: true,
    llmsTxt: true,
    links: ["/despre-noi/"],
  },
  "/despre-noi/": {
    titleMentions: ["Chișinău"],
    descriptionMentions: ["Chișinău"],
    h1Mentions: ["Despre noi", "Chișinău"],
    minWords: 120,
    minProseWords: 120,
    jsonLdTypes: ["AboutPage", "Organization", "BreadcrumbList"],
    textMentions: [
      "Sim Construct Grup S.R.L.",
      "069 149 730",
      "Nicolae Dimo 17/1",
      "Chișinău",
      "Moldova",
    ],
    twinMentions: ["069 149 730", "Nicolae Dimo 17/1", "Chișinău"],
    markdownTwin: true,
    llmsTxt: true,
    links: ["/contact/"],
  },
  "/": {
    titleMentions: ["Chișinău"],
    descriptionMentions: ["Chișinău"],
    descriptionMax: 160,
    localBusiness: {
      telephone: "+373 69 149 730",
      streetAddress: "str. Nicolae Dimo 17/1",
    },
    links: [
      "/categorie/polipropilena/",
      "/categorie/plasa/",
      "/categorie/polietilena/",
      "/categorie/big-bags/",
      "/saci-pentru-legume/",
    ],
    navId: "categories-nav",
    navLinks: [
      "/categorie/polipropilena/",
      "/categorie/plasa/",
      "/categorie/polietilena/",
      "/categorie/big-bags/",
    ],
    navForbidden: ["#Polipropilenă", "#Plasă", "#Polietilenă", "#Big bags"],
  },
};

const URL_SAFE_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// The pages that the machine feeds must list.
const FEED_PAGES = [
  "/saci-pentru-legume/",
  "/categorie/polipropilena/",
  "/categorie/plasa/",
  "/categorie/polietilena/",
  "/categorie/big-bags/",
];

const UNIVERSAL = {
  titleMin: 10,
  titleMax: 75,
  descriptionMin: 30,
  descriptionMax: 175,
};

// ---------------------------------------------------------------- helpers

const failures = [];
const notes = [];

const fail = (url, check, detail) =>
  failures.push({ url, check, detail });

const note = (url, text) => notes.push({ url, text });

const attr = (tag, name) => {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`));
  return match ? match[1] : null;
};

const stripTags = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/g, " ");

const normalizePath = (path) => {
  const clean = decodeURIComponent(path).replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
};

const pageFile = (path) => {
  const clean = normalizePath(path);
  return clean === "/"
    ? join(distDir, "index.html")
    : join(distDir, clean, "index.html");
};

// T6: every <url> entry must hold a valid <lastmod>.
const sitemapEntries = async () => {
  const xml = await readFile(join(distDir, "sitemap-0.xml"), "utf8");
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => ({
    loc: match[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "",
    lastmod: match[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? null,
  }));
};

const sitemapPaths = async () => {
  const xml = await readFile(join(distDir, "sitemap-0.xml"), "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
    const url = new URL(match[1]);
    return decodeURIComponent(url.pathname);
  });
};

const jsonLdOf = (html) => {
  const blocks = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ];

  return blocks.map((match) => {
    try {
      return { data: JSON.parse(match[1]), error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  });
};

const typesOf = (nodes) =>
  nodes.flatMap((node) =>
    Array.isArray(node["@graph"]) ? node["@graph"] : [node],
  );

const productsDir = fileURLToPath(new URL("content/products/", root));

// Product slugs per category file, read from the content front matter.
const productsByCategory = async () => {
  const map = new Map();

  for (const name of await readdir(productsDir)) {
    if (!name.endsWith(".md")) continue;

    const text = await readFile(join(productsDir, name), "utf8");
    const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
    const field = (key) =>
      front
        .match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]
        ?.trim()
        .replace(/^["']|["']$/g, "");

    const category = field("categoryPath");
    const slug = field("slug");
    if (!category || !slug) continue;

    map.set(category, [...(map.get(category) ?? []), slug]);
  }

  return map;
};

// Price and unit per product slug, read from the content front matter.
const productsBySlug = async () => {
  const map = new Map();

  for (const name of await readdir(productsDir)) {
    if (!name.endsWith(".md")) continue;

    const text = await readFile(join(productsDir, name), "utf8");
    const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
    const field = (key) =>
      front
        .match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]
        ?.trim()
        .replace(/^["']|["']$/g, "");

    const slug = field("slug");
    if (!slug) continue;

    const price = Number(field("price"));

    map.set(slug, {
      name: field("name"),
      categoryPath: field("categoryPath"),
      price: Number.isFinite(price) && price > 0 ? price : undefined,
      unit: field("unit"),
      imgSrc: field("imgSrc"),
    });
  }

  return map;
};

// T3: the name of every category, read from the content front matter.
const categoryNames = async () => {
  const dir = fileURLToPath(new URL("content/categories/", root));
  const map = new Map();

  for (const name of await readdir(dir)) {
    if (!name.endsWith(".md")) continue;

    const text = await readFile(join(dir, name), "utf8");
    const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
    const value =
      front.match(/^name:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "") ??
      "";

    map.set(`content/categories/${name}`, value);
  }

  return map;
};

// T3: the use of the products, per category file. The description meta names
// it. The words must stay the same as on the product page.
const PRODUCT_USE = {
  "content/categories/Polipropilena.md": ["cartofi", "cereale"],
  "content/categories/Plasa.md": ["legume", "fructe"],
  "content/categories/Polietilena.md": ["nisip", "gunoi"],
  "content/categories/Big-bags.md": ["cereale", "nisip"],
  "content/categories/Plasa-tubulara-si-stretch.md": [
    "ambalare",
    "paletizare",
  ],
};

const linksOf = (html) =>
  [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((match) =>
    match[1].replace(/&amp;/g, "&"),
  );

const sameRoute = (href, path) =>
  normalizePath(new URL(href, SITE).pathname) === normalizePath(path);

// ---------------------------------------------------------------- checks

const checkPage = async (path) => {
  const file = pageFile(path);

  if (!existsSync(file)) {
    fail(path, "sitemap-route-exists", `no file at ${file}`);
    return;
  }

  const html = await readFile(file, "utf8");
  const expectations = EXPECTATIONS[path] ?? {};

  const titles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)];
  if (titles.length !== 1) {
    fail(path, "single-title", `found ${titles.length} title tags`);
  } else {
    const title = titles[0][1];
    if (
      title.length < UNIVERSAL.titleMin ||
      title.length > UNIVERSAL.titleMax
    ) {
      fail(
        path,
        "title-length",
        `${title.length} characters: "${title}"`,
      );
    }
    for (const word of expectations.titleMentions ?? []) {
      if (!title.toLowerCase().includes(word.toLowerCase())) {
        fail(path, "title-mentions", `"${word}" missing from title`);
      }
    }
  }

  const descriptions = [
    ...html.matchAll(/<meta[^>]*name="description"[^>]*>/g),
  ];
  if (descriptions.length !== 1) {
    fail(path, "single-description", `found ${descriptions.length}`);
  } else {
    const description = attr(descriptions[0][0], "content") ?? "";
    const descriptionMax =
      expectations.descriptionMax ?? UNIVERSAL.descriptionMax;

    if (
      description.length < UNIVERSAL.descriptionMin ||
      description.length > descriptionMax
    ) {
      fail(
        path,
        "description-length",
        `${description.length} characters`,
      );
    }
    for (const word of expectations.descriptionMentions ?? []) {
      if (!description.toLowerCase().includes(word.toLowerCase())) {
        fail(path, "description-mentions", `"${word}" missing`);
      }
    }
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/);
  if (!canonical) {
    fail(path, "canonical-present", "no canonical link");
  } else if (
    normalizePath(new URL(canonical[1], SITE).pathname) !==
    normalizePath(path)
  ) {
    fail(path, "canonical-matches-url", `${canonical[1]} vs ${path}`);
  }

  const headings = [...html.matchAll(/<h1[\s>]/g)];
  if (headings.length !== 1) {
    fail(path, "single-h1", `found ${headings.length} h1 tags`);
  } else {
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
    for (const word of expectations.h1Mentions ?? []) {
      if (!stripTags(h1).toLowerCase().includes(word.toLowerCase())) {
        fail(path, "h1-mentions", `"${word}" missing from h1`);
      }
    }
  }

  if (/name="robots"[^>]*content="[^"]*noindex/i.test(html)) {
    fail(path, "indexable", "page carries noindex");
  }

  if (!/<html[^>]*lang="ro"/i.test(html)) {
    fail(path, "lang-ro", "html lang is not ro");
  }

  checkImageTags(path, html);

  const blocks = jsonLdOf(html);
  blocks.forEach((block, index) => {
    if (block.error) {
      fail(path, "jsonld-parses", `block ${index}: ${block.error}`);
    }
  });

  const nodes = typesOf(
    blocks.filter((block) => block.data).map((block) => block.data),
  );

  for (const type of expectations.jsonLdTypes ?? []) {
    if (!nodes.some((node) => node["@type"] === type)) {
      fail(path, "jsonld-type", `no ${type} node`);
    }
  }

  // T5: the LocalBusiness node carries the facts of the company.
  if (expectations.localBusiness) {
    const business = nodes.find((node) => node["@type"] === "LocalBusiness");

    if (!business) {
      fail(path, "local-business-node", "no LocalBusiness node");
    } else {
      const address = business.address ?? {};

      if (business.telephone !== expectations.localBusiness.telephone) {
        fail(path, "local-business-telephone", `"${business.telephone}"`);
      }
      if (address.streetAddress !== expectations.localBusiness.streetAddress) {
        fail(
          path,
          "local-business-address",
          `streetAddress "${address.streetAddress}"`,
        );
      }
      if (address.addressLocality !== "Chișinău") {
        fail(
          path,
          "local-business-address",
          `addressLocality "${address.addressLocality}"`,
        );
      }
      if (address.addressCountry !== "MD") {
        fail(path, "local-business-address", `addressCountry "${address.addressCountry}"`);
      }
      if ((business.areaServed ?? []).length < 2) {
        fail(path, "local-business-area-served", "fewer than 2 areas");
      }
      if (!business.hasMap) {
        fail(path, "local-business-has-map", "no hasMap");
      }
    }
  }

  if (expectations.minWords) {
    const words = stripTags(html).split(/\s+/).filter(Boolean).length;
    if (words < expectations.minWords) {
      fail(path, "min-words", `${words} words, need ${expectations.minWords}`);
    }
  }

  if (expectations.minProseWords) {
    const main = html.match(/<main[\s>][\s\S]*?<\/main>/)?.[0] ?? "";
    const prose = [...main.matchAll(/<p[\s>][\s\S]*?<\/p>/g)]
      .map((match) => stripTags(match[0]))
      .join(" ");
    const words = prose.split(/\s+/).filter(Boolean).length;
    if (words < expectations.minProseWords) {
      fail(
        path,
        "min-prose-words",
        `${words} words in <main> paragraphs, need ${expectations.minProseWords}`,
      );
    }
  }

  if (expectations.productsOf) {
    const slugs = (await productIndex).get(expectations.productsOf) ?? [];
    if (slugs.length === 0) {
      fail(path, "category-products", `no products for ${expectations.productsOf}`);
    }
    const expected = slugs.map((slug) => normalizePath(`/${slug}/`)).sort();

    const lists = nodes.filter((node) => node["@type"] === "ItemList");
    const matches = lists.some((list) => {
      const urls = (list.itemListElement ?? [])
        .map((item) => item.url ?? item.item?.["@id"] ?? item.item)
        .filter((url) => typeof url === "string")
        .map((url) => normalizePath(new URL(url, SITE).pathname))
        .sort();
      return JSON.stringify(urls) === JSON.stringify(expected);
    });
    if (!matches) {
      fail(
        path,
        "itemlist-products",
        `no ItemList with the ${expected.length} product URLs of ${expectations.productsOf}`,
      );
    }

    const pageLinks = linksOf(html);
    for (const slug of slugs) {
      if (!pageLinks.some((href) => sameRoute(href, `/${slug}/`))) {
        fail(path, "category-product-link", `no link to /${slug}/`);
      }
    }
  }

  if (expectations.productSlugs) {
    const expected = expectations.productSlugs
      .map((slug) => normalizePath(`/${slug}/`))
      .sort();

    const lists = nodes.filter((node) => node["@type"] === "ItemList");
    const matches = lists.some((list) => {
      const urls = (list.itemListElement ?? [])
        .map((item) => item.url ?? item.item?.["@id"] ?? item.item)
        .filter((url) => typeof url === "string")
        .map((url) => normalizePath(new URL(url, SITE).pathname))
        .sort();
      return JSON.stringify(urls) === JSON.stringify(expected);
    });
    if (!matches) {
      fail(
        path,
        "itemlist-products",
        `no ItemList with the ${expected.length} product URLs ${expected.join(", ")}`,
      );
    }

    const pageLinks = linksOf(html);
    for (const slug of expectations.productSlugs) {
      if (!pageLinks.some((href) => sameRoute(href, `/${slug}/`))) {
        fail(path, "product-link", `no link to /${slug}/`);
      }
    }

    const twin = `${normalizePath(path).replace(/\/$/, "")}.md`;
    const twinText = await readFile(
      join(distDir, twin.replace(/^\//, "")),
      "utf8",
    ).catch(() => "");

    for (const slug of expectations.productSlugs) {
      if (!twinText.includes(`/${slug}/`)) {
        fail(path, "markdown-twin-product", `no /${slug}/ in ${twin}`);
      }
    }

    // The price of the product must be on the page and in the Markdown twin.
    const pageText = stripTags(html);
    for (const slug of expectations.productSlugs) {
      const { price, unit } = (await productPrices).get(slug) ?? {};
      const expectedPrice = price
        ? `${(price / 100).toFixed(2)} lei / ${unit?.trim() || "buc"}`
        : "Preț la cerere";

      if (!pageText.includes(expectedPrice)) {
        fail(path, "product-price", `${slug}: no "${expectedPrice}" on the page`);
      }

      if (!twinText.includes(expectedPrice)) {
        fail(
          path,
          "markdown-twin-price",
          `${slug}: no "${expectedPrice}" in ${twin}`,
        );
      }
    }
  }

  if (expectations.faqMin) {
    const faqNodes = nodes.filter((node) => node["@type"] === "FAQPage");
    const pageText = stripTags(html);

    if (faqNodes.length === 0) {
      fail(path, "faq-page-node", "no FAQPage node");
    } else {
      const questions = (faqNodes[0].mainEntity ?? []).filter(
        (item) => item?.["@type"] === "Question",
      );

      if (questions.length < expectations.faqMin) {
        fail(
          path,
          "faq-question-count",
          `${questions.length} questions, need ${expectations.faqMin}`,
        );
      }

      for (const question of questions) {
        const name = question.name ?? "";
        const answer = question.acceptedAnswer?.text ?? "";

        if (!name || !answer) {
          fail(path, "faq-question-complete", `empty question: ${name}`);
          continue;
        }

        if (!pageText.includes(stripTags(name).trim())) {
          fail(path, "faq-question-visible", `question not in page: ${name}`);
        }
      }
    }
  }

  if (expectations.h2Min) {
    const headings = [...html.matchAll(/<h2[\s>]/g)].length;
    if (headings < expectations.h2Min) {
      fail(path, "h2-count", `${headings} h2 headings, need ${expectations.h2Min}`);
    }
  }

  if (expectations.articleSchema) {
    const articles = nodes.filter(
      (node) => node["@type"] === "Article" || node["@type"] === "BlogPosting",
    );

    if (articles.length === 0) {
      fail(path, "article-schema", "no Article or BlogPosting node");
    } else {
      const article = articles[0];
      if (!article.headline) {
        fail(path, "article-headline", "no headline in the Article node");
      }
      if (!article.datePublished) {
        fail(path, "article-date-published", "no datePublished in the Article node");
      }
      const author = article.author;
      const authorName =
        typeof author === "string"
          ? author
          : (author?.name ?? author?.["@id"] ?? "");
      if (!String(authorName).includes("Sim Construct Grup")) {
        fail(path, "article-author", `author is "${authorName}"`);
      }
    }
  }

  if (expectations.productLinks) {
    const pageLinks = linksOf(html);
    for (const slug of expectations.productLinks) {
      if (!pageLinks.some((href) => sameRoute(href, `/${slug}/`))) {
        fail(path, "product-link", `no link to /${slug}/`);
      }
    }

    const twin = `${normalizePath(path).replace(/\/$/, "")}.md`;
    const twinText = await readFile(
      join(distDir, twin.replace(/^\//, "")),
      "utf8",
    ).catch(() => "");

    for (const slug of expectations.productLinks) {
      if (!twinText.includes(`/${slug}/`)) {
        fail(path, "markdown-twin-product", `no /${slug}/ in ${twin}`);
      }
    }
  }

  if (expectations.textMentions) {
    const pageText = stripTags(html);

    for (const word of expectations.textMentions) {
      if (!pageText.toLowerCase().includes(word.toLowerCase())) {
        fail(path, "text-mentions", `"${word}" missing from page text`);
      }
    }
  }

  if (expectations.twinMentions) {
    const twin = `${normalizePath(path).replace(/\/$/, "")}.md`;
    const twinText = await readFile(
      join(distDir, twin.replace(/^\//, "")),
      "utf8",
    ).catch(() => "");

    for (const word of expectations.twinMentions) {
      if (!twinText.toLowerCase().includes(word.toLowerCase())) {
        fail(path, "markdown-twin-mentions", `"${word}" missing from ${twin}`);
      }
    }
  }

  if (expectations.markdownTwin) {
    const twin = `${normalizePath(path).replace(/\/$/, "")}.md`;
    const twinFile = join(distDir, twin.replace(/^\//, ""));

    if (!existsSync(twinFile)) {
      fail(path, "markdown-twin-exists", `no file at ${twinFile}`);
    }

    const alternate = html.match(
      /<link[^>]*rel="alternate"[^>]*type="[^"]*markdown"[^>]*href="([^"]+)"/,
    );

    if (!alternate) {
      fail(path, "markdown-alternate-link", "no alternate markdown link");
    } else if (
      normalizePath(new URL(alternate[1], SITE).pathname) !==
      normalizePath(twin)
    ) {
      fail(
        path,
        "markdown-alternate-link",
        `${alternate[1]} vs ${twin}`,
      );
    }

    const headers = await readFile(join(distDir, "_headers"), "utf8").catch(
      () => "",
    );

    if (
      !headers.includes(
        `Link: <${twin}>; rel="alternate"; type="text/markdown"`,
      )
    ) {
      fail(path, "markdown-header-rule", `no Link header for ${twin}`);
    }
  }

  if (expectations.llmsTxt) {
    const llms = await readFile(join(distDir, "llms.txt"), "utf8").catch(
      () => "",
    );
    const url = `${SITE}${path}`;

    if (!llms.includes(url)) {
      fail(path, "llms-txt-mentions", `${url} missing from llms.txt`);
    }
  }

  if (expectations.navId) {
    const nav =
      html.match(
        new RegExp(
          `<nav[^>]*id="${expectations.navId}"[^>]*>[\\s\\S]*?<\\/nav>`,
        ),
      )?.[0] ?? "";
    if (!nav) {
      fail(path, "nav-present", `no <nav id="${expectations.navId}">`);
    }
    const navLinks = linksOf(nav);
    for (const required of expectations.navLinks ?? []) {
      if (!navLinks.some((href) => sameRoute(href, required))) {
        fail(path, "nav-link", `#${expectations.navId} has no link to ${required}`);
      }
    }
    for (const forbidden of expectations.navForbidden ?? []) {
      if (navLinks.some((href) => decodeURIComponent(href) === forbidden)) {
        fail(path, "nav-forbidden-link", `#${expectations.navId} still links to ${forbidden}`);
      }
    }
  }

  if (titles.length === 1) seenTitles.push({ path, value: titles[0][1] });
  if (descriptions.length === 1) {
    seenDescriptions.push({ path, value: attr(descriptions[0][0], "content") ?? "" });
  }

  const product = productRoutes.get(normalizePath(path));

  if (product) {
    await checkProductPage(
      path,
      html,
      product,
      nodes,
      titles[0]?.[1] ?? "",
      descriptions[0] ? (attr(descriptions[0][0], "content") ?? "") : "",
    );
  }

  const links = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(
    (match) => match[1],
  );

  for (const required of expectations.links ?? []) {
    const found = links.some((href) =>
      normalizePath(new URL(href, SITE).pathname) ===
      normalizePath(required),
    );
    if (!found) {
      fail(path, "internal-link", `no link to ${required}`);
    }
  }

  checkInternalLinks(path, html);
};

// T3: a product page holds the name, the price and the city in the title, the
// use and the city in the description, an encoded canonical, a visible
// breadcrumb, a BreadcrumbList and links to the other products.
const checkProductPage = async (
  path,
  html,
  product,
  nodes,
  title,
  description,
) => {
  const categoryName = categoryNameByPath.get(product.categoryPath) ?? "Saci";

  if (title.length > 65) {
    fail(path, "product-title-length", `${title.length} characters, limit 65`);
  }

  if (!title.includes(product.name)) {
    fail(path, "product-title-name", `"${product.name}" missing from the title`);
  }

  if (!title.includes("Chișinău")) {
    fail(path, "product-title-city", `"Chișinău" missing from the title`);
  }

  // The price shows in the title only when the product holds a price.
  const priceText = product.price
    ? `${(product.price / 100).toFixed(2)} lei`
    : null;

  if (priceText && !title.includes(priceText)) {
    fail(path, "product-title-price", `"${priceText}" missing from the title`);
  }

  if (!priceText && /\d+[.,]\d{2}\s*lei/i.test(title)) {
    fail(
      path,
      "product-title-price",
      "the title holds a price, but the product has none",
    );
  }

  if (description.length < 70 || description.length > 160) {
    fail(
      path,
      "product-description-length",
      `${description.length} characters, need 70 to 160`,
    );
  }

  if (!description.includes(product.name)) {
    fail(
      path,
      "product-description-name",
      `"${product.name}" missing from the description`,
    );
  }

  if (!description.includes("Chișinău")) {
    fail(
      path,
      "product-description-city",
      `"Chișinău" missing from the description`,
    );
  }

  for (const word of PRODUCT_USE[product.categoryPath] ?? []) {
    if (!description.includes(word)) {
      fail(
        path,
        "product-description-use",
        `"${word}" missing from the description`,
      );
    }
  }

  // The canonical must be the encoded product URL.
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const expectedCanonical = `${SITE}/${encodeURIComponent(product.slug)}/`;

  if (canonical !== expectedCanonical) {
    fail(
      path,
      "product-canonical-encoded",
      `${canonical} vs ${expectedCanonical}`,
    );
  }

  // The visible breadcrumb holds the same three levels.
  const expectedLevels = ["Home", categoryName, product.name];

  const nav =
    html.match(/<nav[^>]*aria-label="Breadcrumb"[^>]*>[\s\S]*?<\/nav>/)?.[0] ??
    "";
  const navText = stripTags(nav).replace(/\s+/g, " ").trim();

  if (navText !== expectedLevels.join(" / ")) {
    fail(
      path,
      "product-breadcrumb",
      `"${navText}" vs "${expectedLevels.join(" / ")}"`,
    );
  }

  const lists = nodes.filter((node) => node["@type"] === "BreadcrumbList");

  if (lists.length === 0) {
    fail(path, "product-breadcrumb-schema", "no BreadcrumbList node");
  } else {
    const items = lists[0].itemListElement ?? [];
    const names = items.map((item) => item.name);

    if (JSON.stringify(names) !== JSON.stringify(expectedLevels)) {
      fail(
        path,
        "product-breadcrumb-schema",
        `levels ${JSON.stringify(names)}`,
      );
    }

    items.forEach((item, index) => {
      if (item.position !== index + 1) {
        fail(
          path,
          "product-breadcrumb-schema",
          `position ${item.position} at level ${index + 1}`,
        );
      }
    });

    if (items[2]?.item !== expectedCanonical) {
      fail(
        path,
        "product-breadcrumb-schema",
        `the last level points to ${items[2]?.item}`,
      );
    }
  }

  // The page links to the other products of the same category, and to at
  // least two other products.
  const links = new Set(
    linksOf(html).map((href) => normalizePath(new URL(href, SITE).pathname)),
  );

  for (const slug of (await productIndex).get(product.categoryPath) ?? []) {
    if (slug === product.slug) continue;

    if (!links.has(normalizePath(`/${slug}/`))) {
      fail(path, "related-product-link", `no link to /${slug}/`);
    }
  }

  const productLinks = [...links].filter((route) => productRoutes.has(route));

  if (productLinks.length < 2) {
    fail(
      path,
      "related-product-count",
      `${productLinks.length} product links, need 2`,
    );
  }

  // The Markdown twin holds the price and the breadcrumb.
  const twin = `${normalizePath(path)}.md`;
  const twinText = await readFile(
    join(distDir, twin.replace(/^\//, "")),
    "utf8",
  ).catch(() => "");

  const expectedPrice = product.price
    ? `${(product.price / 100).toFixed(2)} lei / ${product.unit?.trim() || "buc"}`
    : "la cerere";

  if (!twinText.includes(`Preț: ${expectedPrice}`)) {
    fail(
      path,
      "markdown-twin-price",
      `no "Preț: ${expectedPrice}" in ${twin}`,
    );
  }

  if (!twinText.includes(`Breadcrumb: ${expectedLevels.join(" / ")}`)) {
    fail(
      path,
      "markdown-twin-breadcrumb",
      `no breadcrumb in ${twin}`,
    );
  }
};

// T7: every <img> of the built pages needs alt, width and height, and its
// source must exist in dist/. The width and height must match the real size
// of the file, so src/lib/image-sizes.json must hold the sizes of public/.
const checkImageTags = (path, html) => {
  for (const match of html.matchAll(/<img[^>]*>/g)) {
    const tag = match[0];

    if (tag.match(/\balt="/) === null) {
      fail(path, "img-alt", tag.slice(0, 80));
    }

    const src = attr(tag, "src");
    {
      const width = attr(tag, "width");
      const height = attr(tag, "height");

      if (!width || !Number(width)) {
        fail(path, "img-width", tag.slice(0, 80));
      }

      if (!height || !Number(height)) {
        fail(path, "img-height", tag.slice(0, 80));
      }

      const expected = src ? imageSizes[src] : null;

      if (expected) {
        if (Number(width) !== expected[0] || Number(height) !== expected[1]) {
          fail(
            path,
            "img-size-matches-file",
            `${src}: ${width}x${height}, file is ${expected[0]}x${expected[1]}`,
          );
        }
      }
    }

    if (src && !/^(https?:|data:|\/\/)/i.test(src)) {
      const target = decodeURIComponent(
        new URL(src, `https://saci.md${path}`).pathname,
      );

      if (!existsSync(join(distDir, target.replace(/^\//, "")))) {
        fail(path, "img-exists", `${src} -> ${target}`);
      }
    }
  }
};

// T7: every image file in dist/ must stay inside the size budget. No PNG
// may be larger than the PNG budget.
const checkImageFiles = async () => {
  const files = [];

  const walkFiles = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);

      if (entry.isDirectory()) {
        await walkFiles(full);
      } else if (RASTER_IMAGE.test(entry.name)) {
        files.push(full);
      }
    }
  };

  await walkFiles(distDir);

  for (const file of files) {
    const name = file.slice(distDir.length).replace(/^\//, "");
    const size = (await stat(file)).size;

    if (IMAGE_SIZE_EXEMPT.has(name)) continue;

    if (size >= IMAGE_SIZE_MAX) {
      fail(name, "image-size", `${size} bytes, limit ${IMAGE_SIZE_MAX}`);
    }

    if (/\.png$/i.test(name) && size > PNG_SIZE_MAX) {
      fail(name, "png-size", `${size} bytes, limit ${PNG_SIZE_MAX}`);
    }
  }
};

// Every internal <a> and <link> target must exist in dist/. A path with a
// file extension (/categorie/plasa.md, /llms.txt) is a file. Any other path
// is a page folder with an index.html. Slugs with spaces arrive as %20.
const checkInternalLinks = (path, html) => {
  const hrefs = [
    ...html.matchAll(/<(?:a|link) [^>]*href="([^"]+)"/g),
  ].map((match) => match[1].replace(/&amp;/g, "&"));

  for (const href of hrefs) {
    if (/^(#|mailto:|tel:|https?:|\/\/)/i.test(href)) continue;
    const target = decodeURIComponent(
      new URL(href, `https://saci.md${path}`).pathname,
    );
    if (target.startsWith("/_astro") || target.startsWith("/admin")) continue;
    if (!existsSync(distTarget(target))) {
      fail(path, "internal-link-exists", `${href} -> ${target}`);
    }
  }
};

const distTarget = (target) => {
  const last = target.split("/").pop();
  return /\.[a-z0-9]+$/i.test(last)
    ? join(distDir, target.replace(/^\//, ""))
    : pageFile(target);
};

// A product slug is a URL path. Netlify redirects a path with capitals to the
// lowercase path, so the canonical URL and the sitemap URL would redirect.
const checkProductSlugs = (slugs) => {
  for (const slug of slugs) {
    if (!URL_SAFE_SLUG.test(slug)) {
      fail(slug, "product-slug", "use only a-z, 0-9 and single dashes");
    }
  }
};

// The machine feeds must list the landing page and every category page.
const checkFeeds = async () => {
  const productFeed = JSON.parse(
    await readFile(join(distDir, "product-index.json"), "utf8"),
  );
  const catalog = JSON.parse(
    await readFile(join(distDir, ".well-known/ai-catalog.json"), "utf8"),
  );

  const feeds = {
    "/product-index.json": [...productFeed.categories, ...(productFeed.pages ?? [])],
    "/.well-known/ai-catalog.json": catalog.entries,
  };

  for (const [feed, entries] of Object.entries(feeds)) {
    const urls = entries.map((entry) => entry.url);

    for (const page of FEED_PAGES) {
      if (!urls.includes(`${SITE}${page}`)) {
        fail(feed, "feed-page", `no entry for ${page}`);
      }
    }

    for (const { markdownUrl } of entries) {
      if (markdownUrl && !existsSync(distTarget(new URL(markdownUrl).pathname))) {
        fail(feed, "feed-markdown-exists", markdownUrl);
      }
    }
  }
};

// T6: a noindex page must exist, carry noindex, and stay out of the sitemap.
const checkNoindexPage = async (path, paths) => {
  const file = pageFile(path);

  if (!existsSync(file)) {
    fail(path, "noindex-page-exists", `no file at ${file}`);
    return;
  }

  const html = await readFile(file, "utf8");
  const robots = html.match(/<meta[^>]*name="robots"[^>]*>/i)?.[0] ?? "";

  if (!/content="[^"]*noindex/i.test(robots)) {
    fail(path, "noindex-meta", "no robots noindex meta tag");
  }

  if (paths.some((sitemapPath) => normalizePath(sitemapPath) === normalizePath(path))) {
    fail(path, "noindex-not-in-sitemap", "page is in sitemap-0.xml");
  }

  checkImageTags(path, html);
  checkInternalLinks(path, html);
};

// ---------------------------------------------------------------- step 2
// Rules for the page shell, the company facts and the feeds.
// `runStep2Checks` is the entry point. The run block calls it.

const TEL_HREF = "tel:+37369149730";
const NO_TEL_LINK = new Set(["/404.html"]);
const GUIDE_REDIRECTS = [
  "/ghid/cum-alezi-sacii-pentru-legume /ghid/cum-alegi-sacii-pentru-legume/ 301",
  "/ghid/cum-alezi-sacii-pentru-legume/ /ghid/cum-alegi-sacii-pentru-legume/ 301",
  "/ghid/cum-alezi-sacii-pentru-legume.md /ghid/cum-alegi-sacii-pentru-legume.md 301",
];
const TEXT_FILE = /\.(html|md|txt|json|js|xml|webmanifest)$|^_headers$|^_redirects$/;
// A number, then "lei" or "MDL". The space can be a space, a no-break space
// or its entity. "45 de lei" is a price text too.
const PRICE_GAP = "(?:\\s|\\u00a0|&nbsp;|&#160;|&#xa0;)*";
const PRICE_TEXT = new RegExp(
  `\\d+(?:[.,]\\d+)?${PRICE_GAP}(?:de${PRICE_GAP})?(?:lei|mdl)\\b`,
  "gi",
);

// Step 3 rules. Each list holds text that no file of dist/ can hold.
const CLOSED_SACK_TEXT = /sac(?:i|ul|ii)?\s+(?:de\s+rafie\s+)?închi(?:s|și)/gi;
const INFORMAL_LABELS = ["Vezi catalogul", "Arată harta", "Deschide în Google Maps"];
const NOT_FOUND_PAGE = "/404.html";

// The files that hold a manual copy of the company facts.
// `needs` lists the facts that the file must hold.
const COMPANY_COPIES = [
  { file: "public/llms.txt", needs: ["phone", "phoneInternational", "address", "hours", "delivery"] },
  { file: "public/webmcp.js", needs: ["hours", "delivery"] },
  {
    file: "public/.well-known/agent-skills/saci-order-request/SKILL.md",
    needs: ["phone", "phoneInternational", "address", "hours", "delivery"],
  },
  { file: "public/.well-known/agent-skills/saci-catalog-search/SKILL.md", needs: ["phone"] },
];

const runStep2Checks = async (pages, routes) => {
  const feed = JSON.parse(await readFile(join(distDir, "product-index.json"), "utf8"));

  for (const page of [...pages, "/404.html"]) {
    await checkShell(page, routes);
  }

  await checkCompanyCopies(feed);
  await checkGuideRedirects();
  await checkFeedProducts(feed);
  await checkPriceText(routes);
  await checkForbiddenText();
  checkFeedUnits(feed);
};

// Each page: 1 <h1>, 1 robots meta, the skip link, <main id="continut">,
// a phone link, JSON-LD that parses and has no rating and no review.
const checkShell = async (page, routes) => {
  const file = page.endsWith(".html") ? join(distDir, page) : pageFile(page);

  if (!existsSync(file)) {
    fail(page, "shell-page-exists", `no file at ${file}`);
    return;
  }

  const html = await readFile(file, "utf8");

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(page, "shell-one-h1", `${h1Count} <h1> elements`);

  const robotsCount = (html.match(/<meta[^>]*name="robots"[^>]*>/gi) ?? []).length;
  if (robotsCount !== 1) fail(page, "shell-one-robots", `${robotsCount} robots meta tags`);

  if (!(html.match(/<a\s[^>]*>/g) ?? []).some((tag) => attr(tag, "href") === "#continut")) {
    fail(page, "shell-skip-link", 'no <a href="#continut"> skip link');
  }

  if (!(html.match(/<main[^>]*>/g) ?? []).some((tag) => attr(tag, "id") === "continut")) {
    fail(page, "shell-main", 'no <main id="continut">');
  }

  if (!NO_TEL_LINK.has(page) && !html.includes(`href="${TEL_HREF}"`)) {
    fail(page, "shell-tel-link", `no link to ${TEL_HREF}`);
  }

  for (const tag of html.match(/<a\s[^>]*>/g) ?? []) {
    const href = attr(tag, "href") ?? "";

    if (href.startsWith("tel:") && href !== TEL_HREF) {
      fail(page, "shell-tel-href", `phone link "${href}" is not ${TEL_HREF}`);
    }
  }

  if (/<meta[^>]*name="keywords"/i.test(html)) {
    fail(page, "shell-no-meta-keywords", "the page has a keywords meta tag");
  }

  if (page === NOT_FOUND_PAGE) checkNotFoundHead(page, html);

  const blocks = jsonLdOf(html);
  for (const block of blocks) {
    if (block.error) fail(page, "shell-json-ld-parse", block.error);
  }

  const nodes = typesOf(blocks.filter((block) => block.data).map((block) => block.data));
  for (const key of ["aggregateRating", "review"]) {
    if (hasKey(nodes, key)) fail(page, "shell-no-rating", `JSON-LD holds "${key}"`);
  }

  if (hasEmptyList(nodes, "sameAs")) {
    fail(page, "shell-no-empty-same-as", 'JSON-LD holds an empty "sameAs" list');
  }

  const product = routes.get(normalizePath(page));
  if (product && !product.price) {
    const offers = nodes.filter((node) => node["@type"] === "Product" && "offers" in node);
    if (offers.length > 0) {
      fail(page, "shell-no-offer-without-price", "Product has offers, content has no price");
    }
  }

  checkFaqMatch(page, html, nodes);
};

// The page for a URL that does not exist has no canonical link and no
// link to a Markdown twin. No such twin is in dist/.
const checkNotFoundHead = (page, html) => {
  for (const tag of html.match(/<link\s[^>]*>/g) ?? []) {
    const rel = attr(tag, "rel");

    if (rel === "canonical") fail(page, "not-found-no-canonical", "the 404 page has a canonical link");

    if (rel === "alternate" && attr(tag, "type") === "text/markdown") {
      fail(page, "not-found-no-twin-link", "the 404 page has a link to a Markdown twin");
    }
  }
};

// The FAQPage questions and the questions that the visitor sees are the
// same list: same count, same text, same order. The answers agree too.
const checkFaqMatch = (page, html, nodes) => {
  const entities = nodes
    .filter((node) => node["@type"] === "FAQPage")
    .flatMap((node) => node.mainEntity ?? []);

  const inData = entities.map((item) => clean(item.name ?? ""));
  const answersInData = entities.map((item) => clean(item.acceptedAnswer?.text ?? ""));

  const visibleText = (part) => clean(decodeEntities(part.replace(/<[^>]+>/g, "")));

  const inPage = [
    ...html.matchAll(/<summary[^>]*>\s*<h3[^>]*>([\s\S]*?)<\/h3>/g),
  ].map((match) => visibleText(match[1]));

  const answersInPage = [
    ...html.matchAll(/<summary[^>]*>\s*<h3[^>]*>[\s\S]*?<\/summary>\s*<p[^>]*>([\s\S]*?)<\/p>/g),
  ].map((match) => visibleText(match[1]));

  if (inData.length !== inPage.length) {
    fail(page, "faq-same-count", `${inData.length} in JSON-LD, ${inPage.length} in the page`);
    return;
  }

  inData.forEach((question, index) => {
    if (question !== inPage[index]) {
      fail(page, "faq-same-text", `"${question}" is not "${inPage[index]}"`);
    }

    if (answersInData[index] === "" || answersInData[index] !== answersInPage[index]) {
      fail(
        page,
        "faq-same-answer",
        `answer of "${question}": JSON-LD "${answersInData[index]}", page "${answersInPage[index]}"`,
      );
    }
  });
};

// The manual copies of the phone, the address, the hours and the delivery
// text must agree with src/lib/company.ts and with the feed.
const checkCompanyCopies = async (feed) => {
  const facts = await companyFacts();

  if (feed.company.openingHours !== facts.hours) {
    fail("product-index.json", "company-facts", "openingHours differs from company.ts");
  }
  if (feed.company.delivery !== facts.delivery) {
    fail("product-index.json", "company-facts", "delivery differs from company.ts");
  }

  for (const { file, needs } of COMPANY_COPIES) {
    const text = await readFile(fileURLToPath(new URL(file, root)), "utf8").catch(() => null);

    if (text === null) {
      fail(file, "company-copy-exists", "file is missing");
      continue;
    }

    for (const fact of needs) {
      if (!text.includes(facts[fact])) {
        fail(file, "company-copy", `no "${facts[fact]}" (${fact} of company.ts)`);
      }
    }

    // A second, different value of a fact is an error too.
    for (const phone of text.match(/\b0\d{2} \d{3} \d{3}\b/g) ?? []) {
      if (phone !== facts.phone) fail(file, "company-copy", `phone "${phone}"`);
    }
    for (const phone of text.match(/\+373[ \d]{8,11}\d/g) ?? []) {
      if (phone.replace(/ /g, "") !== facts.phoneInternational.replace(/ /g, "")) {
        fail(file, "company-copy", `phone "${phone}"`);
      }
    }
    for (const time of text.match(/\b\d{2}:\d{2}\b/g) ?? []) {
      if (!facts.hours.includes(time)) fail(file, "company-copy", `time "${time}"`);
    }
    for (const line of text.match(/^.*\b(?:Program|Livrare): .*$/gm) ?? []) {
      const fact = line.includes("Program: ") ? facts.hours : facts.delivery;
      if (!line.includes(fact)) fail(file, "company-copy", `line "${line.trim()}"`);
    }
    for (const street of text.match(/str\. [^,\n]+/g) ?? []) {
      if (!facts.address.startsWith(street)) fail(file, "company-copy", `address "${street}"`);
    }
  }
};

// The old guide URL ("alezi") is only in _redirects, in 3 rules.
const checkGuideRedirects = async () => {
  const redirects = await readFile(join(distDir, "_redirects"), "utf8").catch(() => "");
  const lines = redirects.split("\n").map((line) => line.trim());

  for (const rule of GUIDE_REDIRECTS) {
    if (!lines.includes(rule)) fail("_redirects", "guide-redirect", `no rule "${rule}"`);
  }

  for (const file of await textFiles(distDir)) {
    if (file === "_redirects") continue;

    const text = await readFile(join(distDir, file), "utf8");
    if (text.includes("cum-alezi")) fail(file, "guide-old-url", 'holds "cum-alezi"');
  }
};

// Each product of the feed: the URL ends with "/", the page is in dist/,
// and the Markdown twin gives the same size and capacity.
const checkFeedProducts = async (feed) => {
  for (const product of feed.products) {
    const name = `product-index.json ${product.slug}`;

    if (!product.url.startsWith(`${SITE}/`) || !product.url.endsWith("/")) {
      fail(name, "feed-url-slash", `url "${product.url}"`);
      continue;
    }

    if (!existsSync(pageFile(new URL(product.url).pathname))) {
      fail(name, "feed-url-exists", `no page for "${product.url}"`);
    }

    const twinFile = join(distDir, decodeURIComponent(new URL(product.markdownUrl).pathname));
    const twin = await readFile(twinFile, "utf8").catch(() => null);

    if (twin === null) {
      fail(name, "feed-twin-exists", `no file for "${product.markdownUrl}"`);
      continue;
    }

    const size = twin.match(/^- Dimensiuni: (.+)$/m)?.[1] ?? null;
    if (size !== (product.size ?? null)) {
      fail(name, "feed-twin-size", `feed "${product.size}", twin "${size}"`);
    }

    const capacity = twin.match(/^- Capacitate: (.+)$/m)?.[1] ?? null;
    if (capacity !== capacityText(product.capacityKg)) {
      fail(name, "feed-twin-capacity", `feed "${product.capacityKg}", twin "${capacity}"`);
    }
  }
};

// A price text ("45.00 lei") in dist/ must be the price of a product in
// content/. With no price in content/, dist/ holds no price text.
// A product without price can show the price of a different product in a
// related card or in the compare table. Thus, for that product, the rule
// reads only the parts that describe the product itself.
const checkPriceText = async (routes) => {
  const allowed = new Set(
    [...routes.values()]
      .filter((product) => product.price)
      .map((product) => `${(product.price / 100).toFixed(2)} lei`),
  );

  for (const file of await textFiles(distDir)) {
    const text = await readFile(join(distDir, file), "utf8");

    for (const found of priceTexts(text)) {
      if (!allowed.has(normalPrice(found))) {
        fail(file, "price-text-no-source", `"${found}" is not a price in content/`);
      }
    }

    const owner = routes.get(normalizePath(`/${file.replace(/(\/index\.html|\.md)$/, "")}`));
    if (!owner || owner.price) continue;

    for (const found of priceTexts(ownProductText(file, text))) {
      fail(file, "price-text-no-source", `"${found}" on a product without price`);
    }
  }

  const feed = JSON.parse(await readFile(join(distDir, "product-index.json"), "utf8"));

  for (const [route, product] of routes) {
    if (product.price) continue;

    const entry = feed.products.find((item) => item.slug === product.slug);

    if (entry && (entry.price !== null || entry.priceFormatted !== null)) {
      fail(route, "price-text-no-source", "the feed gives a price, content has none");
    }
  }
};

const priceTexts = (text) => new Set(text.match(PRICE_TEXT) ?? []);

// "45,00&nbsp;MDL" becomes "45.00 lei".
const normalPrice = (found) =>
  found
    .replace(/&nbsp;|&#160;|&#xa0;|\u00a0/gi, " ")
    .replace(/\s+/g, " ")
    .replace(",", ".")
    .toLowerCase()
    .replace(/(\d)\s*(?:de\s*)?(?:lei|mdl)$/, "$1 lei");

// No text file of dist/ says that a rafie sack is closed. No file holds an
// informal label: the site uses the formal voice.
const checkForbiddenText = async () => {
  for (const file of await textFiles(distDir)) {
    const text = await readFile(join(distDir, file), "utf8");

    for (const found of new Set(text.match(CLOSED_SACK_TEXT) ?? [])) {
      fail(file, "no-closed-sack-text", `"${found}" has no source in content/`);
    }

    for (const label of INFORMAL_LABELS) {
      if (text.includes(label)) fail(file, "no-informal-label", `informal label "${label}"`);
    }
  }
};

// A product that is sold as a pack does not have the unit "buc".
const checkFeedUnits = (feed) => {
  for (const product of feed.products) {
    if (product.pack && product.unit === "buc") {
      fail(`product-index.json ${product.slug}`, "feed-unit-pack", `pack "${product.pack}", unit "buc"`);
    }
  }
};

// The parts of a product file that describe only that product: all of the
// Markdown twin; for an HTML page the <head>, the section with the <h1> and
// the Product JSON-LD.
const ownProductText = (file, text) => {
  if (file.endsWith(".md")) return text;

  const head = text.split("</head>")[0];
  const heroSection = text.split("<section").find((part) => part.includes("<h1")) ?? "";
  const productNodes = typesOf(jsonLdOf(text)).filter((node) => node?.["@type"] === "Product");

  return [head, heroSection, JSON.stringify(productNodes)].join("\n");
};

// ------------------------------------------------------- step 2 details

// The facts of src/lib/company.ts. The file is TypeScript, so the script
// reads the string values with a pattern.
const companyFacts = async () => {
  const source = await readFile(fileURLToPath(new URL("src/lib/company.ts", root)), "utf8");
  const value = (key) => source.match(new RegExp(`\\b${key}:\\s*"([^"]+)"`))?.[1];

  const facts = {
    phone: value("phoneDisplay"),
    phoneInternational: value("phoneInternational"),
    address: `${value("address")}, ${value("country")}`,
    hours: value("label"),
    delivery: value("delivery"),
  };

  for (const [key, fact] of Object.entries(facts)) {
    if (!fact || fact.includes("undefined")) {
      fail("src/lib/company.ts", "company-facts", `cannot read "${key}"`);
    }
  }

  return facts;
};

// The text of the "Capacitate" line of a twin, for a `capacityKg` value.
const capacityText = (capacityKg) => {
  if (capacityKg === null || capacityKg === undefined || capacityKg === "") return null;

  if (String(capacityKg) === "1000") return "aprox. 1 tonă";

  // A value that starts with a word ("până la 30") is a limit of its own.
  return /^\D/.test(String(capacityKg)) ? `${capacityKg} kg` : `aprox. ${capacityKg} kg`;
};

// The text files of dist/, as paths from dist/. No admin, no _astro.
const textFiles = async (dir, prefix = "") => {
  const files = [];

  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === "admin" || entry.name === "_astro") continue;

    const path = prefix ? `${prefix}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      files.push(...(await textFiles(join(dir, entry.name), path)));
    } else if (TEXT_FILE.test(entry.name)) {
      files.push(path);
    }
  }

  return files;
};

const hasKey = (value, key) => {
  if (Array.isArray(value)) return value.some((item) => hasKey(item, key));
  if (value === null || typeof value !== "object") return false;

  return key in value || Object.values(value).some((item) => hasKey(item, key));
};

// True when `key` holds an empty list at some depth of `value`.
const hasEmptyList = (value, key) => {
  if (Array.isArray(value)) return value.some((item) => hasEmptyList(item, key));
  if (value === null || typeof value !== "object") return false;

  if (Array.isArray(value[key]) && value[key].length === 0) return true;

  return Object.values(value).some((item) => hasEmptyList(item, key));
};

const clean = (text) => text.replace(/\s+/g, " ").trim();

const decodeEntities = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

// ---------------------------------------------------------------- run

if (!existsSync(join(distDir, "sitemap-0.xml"))) {
  throw new Error("dist/sitemap-0.xml is missing. Run `npm run build` first.");
}

const paths = await sitemapPaths();
const entries = await sitemapEntries();
const productIndex = productsByCategory();
const productPrices = productsBySlug();

// T3: the route of every product, so the product rules run on every product
// page. The slug can hold spaces.
const productRoutes = new Map();
for (const [slug, meta] of await productPrices) {
  productRoutes.set(normalizePath(`/${slug}/`), { slug, ...meta });
}

// T3: the name of every category.
const categoryNameByPath = await categoryNames();

// T7: the images that come from the content front matter.
const productImages = new Set(
  [...(await productPrices).values()]
    .map((product) => product.imgSrc)
    .filter(Boolean),
);
// T7: the natural size of every image of public/.
const imageSizes = JSON.parse(
  await readFile(fileURLToPath(new URL("src/lib/image-sizes.json", root)), "utf8"),
);

const seenTitles = [];
const seenDescriptions = [];

for (const route of Object.keys(EXPECTATIONS)) {
  if (!paths.some((path) => normalizePath(path) === normalizePath(route))) {
    fail(route, "expected-route-in-sitemap", "route is not in sitemap-0.xml");
  }
  if (!existsSync(pageFile(route))) {
    fail(route, "expected-route-exists", `no file at ${pageFile(route)}`);
  }
}

for (const { loc, lastmod } of entries) {
  if (!lastmod) {
    fail(loc, "sitemap-lastmod", "no <lastmod> in sitemap-0.xml");
  } else if (Number.isNaN(Date.parse(lastmod))) {
    fail(loc, "sitemap-lastmod", `invalid date "${lastmod}"`);
  }
}
if (entries.length !== paths.length) {
  fail("sitemap-0.xml", "sitemap-lastmod", `${entries.length} <url> entries, ${paths.length} <loc> entries`);
}

checkProductSlugs((await productPrices).keys());
await checkFeeds();

for (const path of NOINDEX) {
  await checkNoindexPage(path, paths);
}

for (const path of paths) {
  if (EXEMPT.has(path)) {
    note(path, "exempt from universal rules");
    continue;
  }
  await checkPage(path);
}

const reportDuplicates = (seen, check) => {
  const byValue = new Map();
  for (const { path, value } of seen) {
    byValue.set(value, [...(byValue.get(value) ?? []), path]);
  }
  for (const [value, owners] of byValue) {
    if (owners.length > 1) fail(owners.join(", "), check, `"${value}"`);
  }
};
reportDuplicates(seenTitles, "unique-title");
reportDuplicates(seenDescriptions, "unique-description");

const distPages = [];
const walk = async (dir, prefix = "") => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === "admin" || entry.name === "_astro") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full, `${prefix}/${entry.name}`);
    } else if (entry.name === "index.html") {
      distPages.push(prefix === "" ? "/" : `${prefix}/`);
    }
  }
};
await walk(distDir);

for (const page of distPages) {
  if (EXEMPT.has(page) || NOINDEX.has(page)) continue;
  if (!paths.some((path) => normalizePath(path) === normalizePath(page))) {
    note(page, "page is not in the sitemap");
  }
}

// T7: the image rules cover every built page, also the ones outside the
// sitemap.
await checkImageFiles();

for (const page of distPages) {
  if (EXEMPT.has(page) || NOINDEX.has(page)) continue;
  if (paths.some((path) => normalizePath(path) === normalizePath(page))) {
    continue;
  }

  const html = await readFile(pageFile(page), "utf8").catch(() => "");
  if (html) checkImageTags(page, html);
}

// Step 2: the page shell, the company facts, the feeds, the price text.
await runStep2Checks(distPages, productRoutes);

for (const { url, check, detail } of failures) {
  console.error(`FAIL ${url} ${check}: ${detail}`);
}
for (const { url, text } of notes) {
  console.log(`note ${url}: ${text}`);
}

console.log(
  `seo-check: ${paths.length} pages, ${failures.length} failures, ${notes.length} notes`,
);

if (failures.length > 0) process.exit(1);
