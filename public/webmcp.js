// WebMCP: gives the saci.md catalog to AI agents in the browser.
// The script does nothing when the browser has no document.modelContext
// (older Chrome: navigator.modelContext).
// Data: /product-index.json. Check: npm run check:webmcp.

// The hours and the delivery text are manual copies.
// Source: src/lib/company.ts (ASSUMPTIONS.openingHours.label and
// ASSUMPTIONS.delivery). When company.ts changes, change these two lines.
const OPENING_HOURS = "Luni–Vineri, 09:00–18:00";
const DELIVERY =
  "Livrare în Chișinău și în Republica Moldova; costul și termenul se stabilesc la telefon.";

const ORDER_NOTE =
  "Comenzile se fac la telefon. Spuneți produsul, mărimea, cantitatea și locul de livrare. Un produs fără preț are prețul la cerere.";

// The categories that recommend_sack reads for each use.
// The names are the category names of /product-index.json, without diacritics.
// A Big Bag is not an answer for a weight below this, in kg.
const BIG_BAG_MIN_KG = 300;
const BIG_BAG_CATEGORY = "big bags";

const USE_CATEGORIES = {
  legume: ["plasa", "polipropilena"],
  cereale: ["polipropilena", "big bags"],
  constructii: ["polietilena", "big bags"],
};

(async () => {
  const modelContext = document.modelContext || navigator.modelContext;

  if (!modelContext) return;

  const index = await loadIndex();

  if (!index) return;

  // The tools go away when the visitor leaves the page.
  const controller = new AbortController();

  window.addEventListener("pagehide", () => controller.abort());

  for (const tool of buildTools(index)) {
    try {
      await modelContext.registerTool(tool, { signal: controller.signal });
    } catch (error) {
      console.warn("WebMCP: registerTool failed for", tool.name, error);
    }
  }
})();

async function loadIndex() {
  try {
    const response = await fetch("/product-index.json");

    if (!response.ok) return null;

    return await response.json();
  } catch {
    return null;
  }
}

function buildTools(index) {
  return [
    {
      name: "list_categories",
      description:
        "Listează categoriile de produse de pe saci.md, cu numărul de produse din fiecare categorie.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: async () =>
        result({
          site: index.company.site,
          categories: index.categories,
        }),
    },
    {
      name: "get_category",
      description:
        "Întoarce o categorie de pe saci.md și produsele ei. Slug-uri: polipropilena, plasa, polietilena, big-bags.",
      inputSchema: {
        type: "object",
        properties: {
          slug: {
            type: "string",
            description:
              "Slug-ul categoriei, de exemplu 'plasa', sau numele ei, de exemplu 'Plasă'.",
          },
        },
        required: ["slug"],
        additionalProperties: false,
      },
      execute: async ({ slug }) => {
        const category = findCategory(index, slug);

        if (!category) {
          return result({
            error: `Categorie negăsită: ${slug}`,
            availableCategories: index.categories.map((item) => ({
              name: item.name,
              url: item.url,
            })),
          });
        }

        const products = index.products.filter(
          (product) => product.category === category.name,
        );

        return result({
          ...category,
          products: products.map(productSummary),
        });
      },
    },
    {
      name: "search_products",
      description:
        "Caută produse în catalogul saci.md după denumire, categorie, dimensiuni sau specificații. De exemplu: 'saci pentru zahăr' sau '50x80'.",
      inputSchema: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description:
              "Textul căutat: denumirea produsului, categoria (de exemplu 'polipropilena') sau dimensiunile (de exemplu '50x80').",
          },
          category: {
            type: "string",
            description:
              "Filtru după categorie: Polipropilenă, Polietilenă, Plasă, Big bags, Plasă tubulară și stretch.",
          },
          maxResults: {
            type: "integer",
            description: "Numărul maxim de rezultate (implicit 10).",
          },
        },
        required: ["query"],
        additionalProperties: false,
      },
      execute: async ({ query, category, maxResults = 10 }) => {
        const needle = normalize(query);
        const wantedCategory = category ? normalize(category) : null;
        const limit = Math.max(1, Math.min(Number(maxResults) || 10, 50));

        const matches = index.products
          .filter((product) => {
            if (wantedCategory && !normalize(product.category).includes(wantedCategory)) {
              return false;
            }

            if (!needle) return true;

            const haystack = normalize(
              [
                product.name,
                product.category,
                product.description,
                ...(product.specs || []),
              ].join(" "),
            );

            return haystack.includes(needle);
          })
          .slice(0, limit);

        return result({
          query,
          count: matches.length,
          products: matches.map(productSummary),
        });
      },
    },
    {
      name: "get_product",
      description:
        "Întoarce toate datele unui produs de pe saci.md: descriere, specificații, categorie, preț și link.",
      inputSchema: {
        type: "object",
        properties: {
          slug: {
            type: "string",
            description: "Slug-ul produsului, de exemplu 'sac-polipropilena-50x80'.",
          },
        },
        required: ["slug"],
        additionalProperties: false,
      },
      execute: async ({ slug }) => {
        const needle = normalize(slug);
        const product = index.products.find(
          (item) => normalize(item.slug) === needle || normalize(item.name) === needle,
        );

        if (!product) {
          return result({
            error: `Produs negăsit: ${slug}`,
            availableSlugs: index.products.map((item) => item.slug),
          });
        }

        return result(product);
      },
    },
    {
      name: "recommend_sack",
      description:
        "Recomandă saci de pe saci.md pentru o greutate pe sac, în kg. Pentru fiecare categorie, întoarce sacii cu cea mai mică capacitate care țin greutatea. Sub 300 kg nu întoarce saci Big Bag. Capacitățile sunt aproximative.",
      inputSchema: {
        type: "object",
        properties: {
          weightKg: {
            type: "number",
            description: "Greutatea pe care clientul o pune într-un sac, în kg. De exemplu 25.",
          },
          use: {
            type: "string",
            enum: Object.keys(USE_CATEGORIES),
            description:
              "Opțional. 'legume': plasă și rafie (polipropilenă). 'cereale': polipropilenă și big bags. 'constructii': polietilenă și big bags.",
          },
        },
        required: ["weightKg"],
        additionalProperties: false,
      },
      execute: async ({ weightKg, use }) => {
        const weight = Number(weightKg);

        if (!Number.isFinite(weight) || weight <= 0) {
          return result({ error: "weightKg trebuie să fie un număr mai mare ca 0." });
        }

        const wantedCategories = USE_CATEGORIES[normalize(use)] || null;

        const recommendations = index.categories
          .filter(
            (category) =>
              !wantedCategories || wantedCategories.includes(normalize(category.name)),
          )
          .filter(
            (category) =>
              weight >= BIG_BAG_MIN_KG || normalize(category.name) !== BIG_BAG_CATEGORY,
          )
          .flatMap((category) =>
            smallestSacksFor(
              weight,
              index.products.filter((product) => product.category === category.name),
            ),
          );

        return result({
          weightKg: weight,
          use: wantedCategories ? normalize(use) : null,
          count: recommendations.length,
          recommendations: recommendations.map(({ product, range }) => ({
            ...productSummary(product),
            capacityKg: capacityLabel(product, range),
          })),
          note: "Capacitățile sunt aproximative și depind de produs. Sacul din plasă are ochiuri: aerul circulă. Sacul de rafie este țesut din fire de polipropilenă. Confirmați mărimea, prețul și stocul la telefon.",
          phone: index.company.phoneDisplay,
        });
      },
    },
    {
      name: "get_contact",
      description:
        "Întoarce datele de contact ale companiei Sim Construct Grup S.R.L. (saci.md): telefon, adresă, hartă, program și livrare.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: async () =>
        result({
          ...index.company,
          openingHours: OPENING_HOURS,
          delivery: DELIVERY,
          howToOrder: ORDER_NOTE,
          contactPage: `${index.company.site}/contact/`,
        }),
    },
  ];
}

// ------------------------------------------------------------------ details

function result(payload) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

// Lower case, no diacritics: "Plasă" becomes "plasa".
function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

// The short form of a product, for lists.
function productSummary(product) {
  return {
    name: product.name,
    slug: product.slug,
    category: product.category,
    size: product.size ?? null,
    capacityKg: product.capacityKg ?? null,
    pack: product.pack ?? null,
    specs: product.specs,
    url: product.url,
    markdownUrl: product.markdownUrl,
    outOfStock: product.outOfStock,
    price: product.price,
    priceFormatted: product.priceFormatted,
    currency: product.currency,
    unit: product.unit,
    wholesaleNote: product.wholesaleNote,
  };
}

// Finds a category by its slug ("big-bags") or by its name ("Big bags").
function findCategory(index, slug) {
  const needle = normalize(slug).replace(/\s+/g, "-");

  if (!needle) return null;

  return (
    index.categories.find(
      (category) =>
        String(category.url || "").includes(`/categorie/${needle}/`) ||
        normalize(category.name).replace(/\s+/g, "-") === needle,
    ) || null
  );
}

// The capacity of a product in kg, as { min, max }, or null.
// It reads, in this order:
// 1. the field capacityKg, for example "20–30";
// 2. the spec line, for example "Capacitate de încărcare: 20 – 30 kg";
// 3. the first weight in the description, for example "de 35 kg".
// Steps 2 and 3 are for an index that does not have the field capacityKg.
function capacityRange(product) {
  const specLine = (product.specs || []).find((spec) =>
    /(capacitate|greutate)[^:]*:.*\d\s*kg/i.test(spec),
  );

  const inDescription = String(product.description || "").match(
    /\d+(\s*[–-]\s*\d+)?\s*kg/i,
  );

  const source =
    product.capacityKg ||
    (specLine ? specLine.split(":").pop() : "") ||
    (inDescription ? inDescription[0] : "");

  const numbers = (String(source).match(/\d+/g) || []).map(Number);

  if (numbers.length === 0) return null;

  return { min: Math.min(...numbers), max: Math.max(...numbers) };
}

// The sacks in stock with the smallest capacity that holds the weight.
// 2 sacks with the same capacity are both given, the smaller sack first.
// A sack with a range, for example 20–30 kg, is not an answer for a weight
// below the range. This is the same rule as smallestSackFor in
// src/lib/legume.ts.
function smallestSacksFor(weight, products) {
  const candidates = products
    .filter((product) => !product.outOfStock)
    .map((product) => ({ product, range: capacityRange(product) }))
    .filter((entry) => entry.range && entry.range.max >= weight)
    .sort((a, b) => a.range.max - b.range.max);

  const best = candidates[0];

  if (!best) return [];

  const isRange = best.range.min < best.range.max;

  if (isRange && best.range.min > weight) return [];

  return candidates
    .filter(
      (entry) => entry.range.max === best.range.max && entry.range.min === best.range.min,
    )
    .sort((a, b) => sizeVolume(a.product) - sizeVolume(b.product));
}

// "90 × 90 × 110 cm" gives 90 * 90 * 110. A product with no size goes last.
function sizeVolume(product) {
  const numbers = (String(product.size ?? "").match(/\d+/g) || []).map(Number);

  if (numbers.length === 0) return Infinity;

  return numbers.reduce((volume, side) => volume * side, 1);
}

// The same words as the pages: "20–30", "aprox. 35", "până la 30",
// "aprox. 1 tonă".
function capacityLabel(product, range) {
  const own = String(product.capacityKg ?? "");

  if (/^\D/.test(own)) return own;
  if (range.min < range.max) return `${range.min}–${range.max}`;
  if (range.max === 1000) return "aprox. 1 tonă";

  return `aprox. ${range.max}`;
}
