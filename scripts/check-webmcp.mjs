// Self-check for public/webmcp.js. It stubs the browser globals, then makes
// sure that the six catalog tools register and that they give correct answers.
// Run with: npm run check:webmcp (needs `astro build` first for dist/product-index.json)

import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

const EXPECTED_TOOLS = [
  "get_category",
  "get_contact",
  "get_product",
  "list_categories",
  "recommend_sack",
  "search_products",
];

const index = JSON.parse(
  await readFile(new URL("dist/product-index.json", root), "utf8"),
);

const registered = [];

Object.defineProperty(globalThis, "navigator", {
  value: { modelContext: undefined },
  configurable: true,
});

globalThis.document = {
  modelContext: {
    registerTool: async (tool, options) => {
      registered.push({ tool, options });
    },
  },
};

globalThis.window = { addEventListener: () => {} };

globalThis.fetch = async () => ({
  ok: true,
  json: async () => index,
});

await import(new URL("public/webmcp.js", root));

await new Promise((resolve) => setTimeout(resolve, 100));

const names = registered.map((entry) => entry.tool.name).sort();

if (JSON.stringify(names) !== JSON.stringify(EXPECTED_TOOLS)) {
  throw new Error(`Unexpected tools: ${names.join(", ")}`);
}

if (!registered.every((entry) => entry.options?.signal)) {
  throw new Error("Missing AbortSignal in registerTool options");
}

// search_products
const found = await run("search_products", { query: "50x80" });

if (!JSON.stringify(found).includes("Sac Polipropilenă 50x80")) {
  throw new Error("search_products did not find the 50x80 bag");
}

// get_category
const mesh = await run("get_category", { slug: "plasa" });

if (mesh.name !== "Plasă" || mesh.products.length !== mesh.productCount) {
  throw new Error("get_category did not return the products of 'plasa'");
}

const noCategory = await run("get_category", { slug: "nu-exista" });

if (!noCategory.error) {
  throw new Error("get_category must return an error for an unknown slug");
}

// recommend_sack: 25 kg of vegetables gives rafie 50x80 and mesh 52x72.
const advice = await run("recommend_sack", { weightKg: 25, use: "legume" });
const advised = advice.recommendations.map((item) => item.slug).sort();

if (
  JSON.stringify(advised) !==
  JSON.stringify(["sac-polipropilena-50x80", "saci-plasa-52x72"])
) {
  throw new Error(`recommend_sack gave for 25 kg: ${advised.join(", ") || "nothing"}`);
}

const badWeight = await run("recommend_sack", { weightKg: 0 });

if (!badWeight.error) {
  throw new Error("recommend_sack must return an error for a weight of 0");
}

// get_contact
const contact = await run("get_contact", {});

if (!contact.openingHours || !contact.delivery || !contact.phoneDisplay) {
  throw new Error("get_contact must return the phone, the hours and the delivery text");
}

console.log("webmcp ok:", names.join(", "));

// Runs one tool and returns its JSON answer as an object.
async function run(name, input) {
  const entry = registered.find((candidate) => candidate.tool.name === name);
  const answer = await entry.tool.execute(input);

  return JSON.parse(answer.content[0].text);
}
